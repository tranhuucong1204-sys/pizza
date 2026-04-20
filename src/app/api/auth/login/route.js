import dbConnect from "@/libs/mongodb";
import User from "@/libs/models/User";
import { cookies } from "next/headers";

export async function POST(request) {
    try {
        await dbConnect();
        const { phone, password } = await request.json();

        const user = await User.findOne({ phone });
        if (!user) {
            return Response.json({ error: "Số điện thoại không tồn tại!" }, { status: 400 });
        }

        if (user.password !== password) {
            return Response.json({ error: "Mật khẩu không chính xác!" }, { status: 400 });
        }

        // Tạo cookie server-side
        const cookieStore = await cookies();
        const maxAge = 60 * 60 * 24 * 7; // 7 ngày

        cookieStore.set("user_role", user.role, {
            path: "/",
            maxAge: maxAge,
            sameSite: "strict",
            secure: process.env.NODE_ENV === "production",
            httpOnly: false, // Middleware cần đọc để redirect
        });

        cookieStore.set("user_session", "true", {
            path: "/",
            maxAge: maxAge,
            sameSite: "strict",
            secure: process.env.NODE_ENV === "production",
            httpOnly: false, // Middleware cần đọc
        });

        return Response.json({ 
            message: "Đăng nhập thành công!", 
            user: { 
                name: user.name, 
                phone: user.phone, 
                role: user.role,
                address: user.address || ""
            } 
        });
    } catch (error) {
        console.error("Login Error:", error);
        return Response.json({ error: "Lỗi máy chủ khi đăng nhập" }, { status: 500 });
    }
}

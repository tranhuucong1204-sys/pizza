import { cookies } from "next/headers";

export async function POST() {
    try {
        const cookieStore = await cookies();
        
        // Xóa các cookie xác thực
        cookieStore.set("user_role", "", { path: "/", maxAge: 0 });
        cookieStore.set("user_session", "", { path: "/", maxAge: 0 });

        return Response.json({ message: "Đăng xuất thành công!" });
    } catch (error) {
        console.error("Logout Error:", error);
        return Response.json({ error: "Lỗi máy chủ khi đăng xuất" }, { status: 500 });
    }
}

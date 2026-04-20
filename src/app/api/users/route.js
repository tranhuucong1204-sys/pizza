import dbConnect from "@/libs/mongodb";
import User from "@/libs/models/User";

export async function GET(request) {
    try {
        await dbConnect();
        const users = await User.find({}).sort({ createdAt: -1 }).lean();
        return Response.json(users);
    } catch (error) {
        console.error(error);
        return Response.json({ error: "Lỗi kết nối cơ sở dữ liệu" }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        await dbConnect();
        const body = await request.json();
        
        // Kiểm tra số điện thoại đã tồn tại
        const existing = await User.findOne({ phone: body.phone });
        if (existing) {
            return Response.json({ error: "Số điện thoại này đã được đăng ký" }, { status: 400 });
        }

        const newUser = await User.create({
            name: body.name,
            phone: body.phone,
            email: body.email || "",
            password: body.password || "123456", // mật khẩu mặc định nếu trống
            role: body.role || "user",
            address: body.address || ""
        });
        
        return Response.json({ message: "Thêm người dùng thành công", data: newUser });
    } catch (error) {
        console.error(error);
        return Response.json({ error: "Lỗi hệ thống khi thêm người dùng" }, { status: 500 });
    }
}

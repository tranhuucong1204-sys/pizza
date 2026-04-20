import dbConnect from "@/libs/mongodb";
import User from "@/libs/models/User";

export async function POST(request) {
    try {
        await dbConnect();
        const { name, phone, password } = await request.json();

        // Kiểm tra xem số điện thoại đã tồn tại chưa
        const userExists = await User.findOne({ phone });
        if (userExists) {
            return Response.json({ error: "Số điện thoại này đã được đăng ký!" }, { status: 400 });
        }

        // Tạo người dùng mới (Lưu ý: Trong thực tế nên hash password)
        const newUser = await User.create({
            name,
            phone,
            password
        });

        return Response.json({ message: "Đăng ký thành công!", user: { name: newUser.name, phone: newUser.phone } });
    } catch (error) {
        console.error("Register Error:", error);
        return Response.json({ error: "Lỗi máy chủ khi đăng ký" }, { status: 500 });
    }
}

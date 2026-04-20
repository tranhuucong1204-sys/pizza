import dbConnect from "@/libs/mongodb";
import User from "@/libs/models/User";

export async function PUT(request) {
    try {
        await dbConnect();
        const { phone, name, address } = await request.json();

        if (!phone) {
            return Response.json({ error: "Thiếu số điện thoại!" }, { status: 400 });
        }

        const user = await User.findOneAndUpdate(
            { phone },
            { name, address },
            { new: true }
        );

        if (!user) {
            return Response.json({ error: "Không tìm thấy người dùng!" }, { status: 404 });
        }

        return Response.json({
            message: "Cập nhật thông tin thành công!",
            user: {
                name: user.name,
                phone: user.phone,
                role: user.role,
                address: user.address || ""
            }
        });
    } catch (error) {
        console.error("Update Profile Error:", error);
        return Response.json({ error: "Lỗi máy chủ khi cập nhật" }, { status: 500 });
    }
}

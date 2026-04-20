import dbConnect from "@/libs/mongodb";
import User from "@/libs/models/User";

export async function GET(request, { params }) {
    try {
        await dbConnect();
        const { id } = await params;
        const user = await User.findById(id).lean();
        
        if (!user) {
            return Response.json({ error: "Không tìm thấy người dùng" }, { status: 404 });
        }
        
        return Response.json(user);
    } catch (error) {
        console.error(error);
        return Response.json({ error: "Lỗi kết nối cơ sở dữ liệu" }, { status: 500 });
    }
}

export async function PATCH(request, { params }) {
    try {
        await dbConnect();
        const { id } = await params;
        const body = await request.json();

        // Kiểm tra xem user có sửa sđt thành sđt của người khác không
        if (body.phone) {
            const existing = await User.findOne({ phone: body.phone, _id: { $ne: id } });
            if (existing) {
                return Response.json({ error: "Số điện thoại đã bị trùng với tài khoản khác!" }, { status: 400 });
            }
        }

        const updateData = { ...body };
        // Giữ nguyên password cũ nếu password mới rỗng
        if (!updateData.password) {
            delete updateData.password;
        }

        const updatedUser = await User.findByIdAndUpdate(id, updateData, { new: true });
        if (!updatedUser) {
            return Response.json({ error: "Không tìm thấy tài khoản để cập nhật" }, { status: 404 });
        }

        return Response.json({ message: "Cập nhật thành công", user: updatedUser });
    } catch (error) {
        console.error("Update User Error:", error);
        return Response.json({ error: "Lỗi khi cập nhật tài khoản" }, { status: 500 });
    }
}

export async function DELETE(request, { params }) {
    try {
        await dbConnect();
        const { id } = await params;

        const deletedUser = await User.findByIdAndDelete(id);
        if (!deletedUser) {
            return Response.json({ error: "Không tìm thấy tài khoản" }, { status: 404 });
        }

        return Response.json({ message: "Xóa tài khoản thành công" });
    } catch (error) {
        console.error("Delete User Error:", error);
        return Response.json({ error: "Lỗi hệ thống khi xóa tài khoản" }, { status: 500 });
    }
}

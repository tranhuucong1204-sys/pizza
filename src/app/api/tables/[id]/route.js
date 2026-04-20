import dbConnect from "@/libs/mongodb";
import Table from "@/libs/models/Table";

export async function PUT(request, { params }) {
    try {
        await dbConnect();
        const { id } = await params; // This is the MongoDB _id
        const body = await request.json();

        // Kiểm tra xem ID (Number) hoặc name mới có trùng với bàn khác không
        if (body.id || body.name) {
            const query = { _id: { $ne: id }, $or: [] };
            if (body.id) query.$or.push({ id: body.id });
            if (body.name) query.$or.push({ name: body.name });
            
            if (query.$or.length > 0) {
                const existing = await Table.findOne(query);
                if (existing) {
                    return Response.json({ error: "ID bàn hoặc tên bàn đã bị trùng với bàn khác!" }, { status: 400 });
                }
            }
        }

        const updatedTable = await Table.findByIdAndUpdate(id, body, { new: true });
        if (!updatedTable) {
            return Response.json({ error: "Không tìm thấy bàn để cập nhật!" }, { status: 404 });
        }

        return Response.json({ message: "Cập nhật bàn thành công", table: updatedTable });
    } catch (error) {
        console.error("Update Table Error:", error);
        return Response.json({ error: "Lỗi khi cập nhật bàn" }, { status: 500 });
    }
}

export async function DELETE(request, { params }) {
    try {
        await dbConnect();
        const { id } = await params;

        const deletedTable = await Table.findByIdAndDelete(id);
        if (!deletedTable) {
            return Response.json({ error: "Không tìm thấy bàn để xóa!" }, { status: 404 });
        }

        return Response.json({ message: "Xóa bàn thành công" });
    } catch (error) {
        console.error("Delete Table Error:", error);
        return Response.json({ error: "Lỗi hệ thống khi xóa bàn" }, { status: 500 });
    }
}

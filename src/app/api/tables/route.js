import dbConnect from "@/libs/mongodb";
import Table from "@/libs/models/Table";

export async function GET() {
    try {
        await dbConnect();
        const tables = await Table.find({}).sort({ id: 1 });
        return Response.json(tables);
    } catch (error) {
        console.error("Error fetching tables:", error);
        return Response.json({ error: "Lỗi kết nối cơ sở dữ liệu" }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        await dbConnect();
        const body = await request.json();
        
        // Kiểm tra bàn đã tồn tại chưa (dựa theo trường `id` Number hoặc `name`)
        const existingTable = await Table.findOne({ $or: [{ id: body.id }, { name: body.name }] });
        if (existingTable) {
            return Response.json({ error: "ID bàn hoặc tên bàn đã tồn tại!" }, { status: 400 });
        }

        const newTable = await Table.create(body);
        return Response.json({ message: "Thêm bàn thành công", table: newTable }, { status: 201 });
    } catch (error) {
        console.error("Error creating table:", error);
        return Response.json({ error: "Lỗi tạo bàn mới: " + error.message }, { status: 500 });
    }
}

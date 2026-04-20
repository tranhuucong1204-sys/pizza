import dbConnect from "@/libs/mongodb";
import Order from "@/libs/models/Order";

export async function PATCH(request, { params }) {
    try {
        await dbConnect();
        const { id } = await params;
        const body = await request.json();

        // Cập nhật trạng thái
        // id ở đây là collection _id hoặc orderId tuỳ logic. Do ở frontend thường xài _id của Mongo.
        // Có thể filter bằng _id hoặc orderId
        const order = await Order.findByIdAndUpdate(id, body, { new: true });
        
        if (!order) {
            return Response.json({ error: "Không tìm thấy đơn hàng" }, { status: 404 });
        }

        return Response.json({ success: true, order });
    } catch (error) {
        console.error("Lỗi cập nhật đơn hàng:", error);
        return Response.json({ error: "Lỗi hệ thống" }, { status: 500 });
    }
}

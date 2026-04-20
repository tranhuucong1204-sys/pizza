import dbConnect from "@/libs/mongodb";
import Order from "@/libs/models/Order";

export async function POST(request) {
    try {
        await dbConnect();
        const body = await request.json();
        
        // Tạo orderId ngẫu nhiên
        const orderId = "DH" + Math.floor(100000 + Math.random() * 900000);
        
        // Tạo đơn hàng lưu vào Database
        const newOrder = await Order.create({
            ...body,
            orderId,
            status: 'pending',
            paymentStatus: body.paymentMethod === 'cod' ? 'unpaid' : 'unpaid'
        });
        
        // Tạo VietQR URL nếu thanh toán chuyển khoản
        let qrUrl = null;
        if (body.paymentMethod === "bank_transfer") {
            const bankId = "STB"; // Sacombank
            const accountNo = "060249266158"; // Demo Account
            const accountName = "NGUYEN VAN A";
            qrUrl = `https://img.vietqr.io/image/${bankId}-${accountNo}-compact2.png?amount=${newOrder.totalAmount}&addInfo=Thanh+toan+don+hang+${orderId}&accountName=${encodeURIComponent(accountName)}`;
        }

        return Response.json({ 
            message: body.paymentMethod === "cod" ? "Đặt hàng thành công! Vui lòng chuẩn bị tiền mặt khi nhận hàng." : "Tạo đơn hàng chuyển khoản thành công", 
            order: newOrder,
            qrUrl 
        });
    } catch (error) {
        console.error("DEBUG ORDER ERROR:", error);
        return Response.json({ error: "Lỗi khi tạo đơn hàng: " + error.message }, { status: 500 });
    }
}

export async function GET(request) {
    try {
        await dbConnect();
        const { searchParams } = new URL(request.url);
        const phone = searchParams.get('phone');
        
        if (phone) {
            const orders = await Order.find({ customerPhone: phone }).sort({ createdAt: -1 });
            return Response.json(orders);
        } else {
            const orders = await Order.find({}).sort({ createdAt: -1 });
            return Response.json(orders);
        }
    } catch (error) {
        console.error(error);
        return Response.json({ error: "Lỗi khi lấy danh sách đơn hàng" }, { status: 500 });
    }
}

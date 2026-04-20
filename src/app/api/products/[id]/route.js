import dbConnect from "@/libs/mongodb";
import Product from "@/libs/models/Product";

export async function GET(request, { params }) {
    try {
        await dbConnect();
        const { id } = await params;
        const product = await Product.findById(id).lean();
        
        if (!product) {
            return Response.json({ error: "Không tìm thấy sản phẩm" }, { status: 404 });
        }
        
        return Response.json(product);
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

        // Kiểm tra nếu id product (trường tùy chỉnh ID) có bị trùng hay không nếu người dùng update id (mã sp) mới
        if (body.id) {
            const existing = await Product.findOne({ id: body.id, _id: { $ne: id } });
            if (existing) {
                return Response.json({ error: "Mã sản phẩm đã tồn tại!" }, { status: 400 });
            }
        }

        const updatedProduct = await Product.findByIdAndUpdate(id, body, { new: true });
        if (!updatedProduct) {
            return Response.json({ error: "Không tìm thấy sản phẩm để cập nhật" }, { status: 404 });
        }

        return Response.json({ message: "Cập nhật thành công", product: updatedProduct });
    } catch (error) {
        console.error("Update Product Error:", error);
        return Response.json({ error: "Lỗi khi cập nhật sản phẩm" }, { status: 500 });
    }
}

export async function DELETE(request, { params }) {
    try {
        await dbConnect();
        const { id } = await params;

        const deletedProduct = await Product.findByIdAndDelete(id);
        if (!deletedProduct) {
            return Response.json({ error: "Không tìm thấy sản phẩm" }, { status: 404 });
        }

        return Response.json({ message: "Xóa thành công" });
    } catch (error) {
        console.error("Delete Product Error:", error);
        return Response.json({ error: "Lỗi hệ thống khi xóa sản phẩm" }, { status: 500 });
    }
}

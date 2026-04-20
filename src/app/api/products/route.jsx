import dbConnect from "@/libs/mongodb";
import Product from "@/libs/models/Product";

export async function GET(request) { // Trả về ds sản phẩm
    try {
        await dbConnect();
        const productList = await Product.find({}).lean();
        return Response.json(productList);
    } catch (error) {
        console.error(error);
        return Response.json({ error: "Lỗi kết nối cơ sở dữ liệu rồi ní" }, { status: 500 });
    }
}

export async function POST(request) { // Thêm sản phẩm
    try {
        await dbConnect();
        const body = await request.json();
        const newProduct = await Product.create(body);
        return Response.json({ message: "Thêm thành công", data: newProduct });
    } catch (error) {
        console.error(error);
        return Response.json({ error: "Lỗi khi thêm sản phẩm" }, { status: 500 });
    }
}
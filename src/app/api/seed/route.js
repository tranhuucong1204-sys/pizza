import dbConnect from "@/libs/mongodb";
import Product from "@/libs/models/Product";
import User from "@/libs/models/User";

export async function GET() {
    try {
        await dbConnect();

        // Xóa dữ liệu cũ để tránh xung đột schema mới
        await Product.deleteMany({});
        await User.deleteMany({});

        // Tạo danh sách users mẫu theo Schema mới
        const users = [
            { 
                name: "Admin Bbang Pizza", 
                phone: "0123456789", 
                password: "123", 
                role: "admin",
                address: "70 Tô Ký, Quận 12, TP.HCM"
            },
            { 
                name: "Khách Hàng Demo", 
                phone: "0987654321", 
                password: "123", 
                role: "user",
                address: "Lê Văn Việt, Quận 9, TP.HCM"
            }
        ];

        // Tạo danh sách products (Pizza)
        const products = [
            // Phô Mai
            { name: "Pizza Phô Mai Giòn", category: "Phô Mai", description: "Bánh pizza với lớp phô mai nướng giòn rụm, thơm nức mũi.", price: 150000, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000&auto=format&fit=crop" },
            { name: "Pizza Rau Củ Nhiệt Đới", category: "Phô Mai", description: "Dành cho người yêu thích sự thanh đạm và tươi mới.", price: 140000, image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=80&w=1000&auto=format&fit=crop" },
            { name: "Pizza Phô Mai Nấm Truffle", category: "Phô Mai", description: "Hương thơm nấm Truffle quyến rũ trên nền phô mai hảo hạng.", price: 210000, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000&auto=format&fit=crop" },
            
            // Hải Sản
            { name: "Pizza Hải Sản Đào", category: "Hải Sản", description: "Hải sản tươi ngon kết hợp với đào tươi mọng nước.", price: 200000, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1000&auto=format&fit=crop" },
            { name: "Pizza Thập Cẩm Đặc Biệt", category: "Hải Sản", description: "Sự kết hợp hoàn hảo của tất cả nguyên liệu tươi ngon nhất.", price: 220000, image: "https://images.unsplash.com/photo-1511689660979-10d2b1aada49?q=80&w=1000&auto=format&fit=crop" },
            { name: "Pizza Hải Sản Sốt Pesto", category: "Hải Sản", description: "Tôm mực cỡ lớn cùng sốt Pesto xanh mướt thơm lừng.", price: 230000, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1000&auto=format&fit=crop" },

            // Thịt
            { name: "Pizza Bò Mỹ Nướng", category: "Thịt", description: "Thịt bò Mỹ mềm mại kết hợp sốt BBQ đậm đà.", price: 180000, image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?q=80&w=1000&auto=format&fit=crop" },
            { name: "Pizza Pepperoni Đỏ", category: "Thịt", description: "Pepperoni cay nhẹ, phô mai kéo sợi đặc trưng.", price: 160000, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=1000&auto=format&fit=crop" },
            { name: "Pizza Gà Nấm Hương", category: "Thịt", description: "Gà xé tay kết hợp nấm hương rừng thơm phức.", price: 170000, image: "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?q=80&w=1000&auto=format&fit=crop" }
        ];

        // Thêm dữ liệu mới
        await User.insertMany(users);
        await Product.insertMany(products);

        return Response.json({ 
            message: "Seeding thành công! Đã cập nhật 2 Users và 9 Pizzas theo cấu trúc mới.", 
            test_accounts: [
                { phone: "0123456789", password: "123", role: "admin" },
                { phone: "0987654321", password: "123", role: "user" }
            ]
        });
    } catch (error) {
        console.error("Lỗi khi seed data:", error);
        return Response.json({ error: "Có lỗi xảy ra khi tạo dữ liệu mới: " + error.message }, { status: 500 });
    }
}

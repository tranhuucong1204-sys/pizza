import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    image: { type: String }
}, { timestamps: true });

const UserSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'user'], default: 'user' }
}, { timestamps: true });

const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);
const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function seed() {
    try {
        await mongoose.connect("mongodb://localhost:27017/pizaa");
        
        await Product.deleteMany({});
        await User.deleteMany({});

        const users = [
            { id: "u1", name: "Admin Nghĩa", password: "123", role: "admin" },
            { id: "u2", name: "Customer Bình", password: "123", role: "user" }
        ];

        const products = [
            // --- HẢI SẢN (7 món) ---
            { id: "p1", name: "Pizza Hải Sản Đào", category: "Hải Sản", description: "Hải sản tươi ngon kết hợp với đào tươi", price: 200000, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600" },
            { id: "p2", name: "Pizza Hải Sản Pesto", category: "Hải Sản", description: "Mực và tôm sú tươi nướng kèm xốt Pesto xanh mướt", price: 210000, image: "https://images.unsplash.com/photo-1564936281291-294551497d81?auto=format&fit=crop&w=600" },
            { id: "p3", name: "Pizza Mực Ống Sốt Tỏi", category: "Hải Sản", description: "Mực ống giòn sần sật quyện sốt tỏi bơ thơm lừng", price: 185000, image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=600" },
            { id: "p4", name: "Pizza Tôm Sú Cay", category: "Hải Sản", description: "Tôm sú tươi nướng kèm sốt cay phô mai mozzarella béo ngậy", price: 195000, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600" },
            { id: "p5", name: "Pizza Cá Hồi Xông Khói", category: "Hải Sản", description: "Cá hồi Na Uy xông khói kết hợp hành tây và sốt kem chua", price: 250000, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600" },
            { id: "p6", name: "Pizza Cua Tuyết Phô Mai", category: "Hải Sản", description: "Thịt cua tuyết dai ngọt phủ đầy phô mai ngập tràn", price: 280000, image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=600" },
            { id: "p7", name: "Pizza Trái Cây Biển", category: "Hải Sản", description: "Sự kết hợp hoàn hảo từ dứa, thanh cua và phô mai", price: 175000, image: "https://images.unsplash.com/photo-1571407921644-83b5440ed3de?auto=format&fit=crop&w=600" },

            // --- THỊT (7 món) ---
            { id: "p8", name: "Pizza Gà Nướng BBQ", category: "Thịt", description: "Gà nướng thơm lừng với sốt BBQ đậm đà", price: 160000, image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=600" },
            { id: "p9", name: "Pizza Xúc Xích Ý", category: "Thịt", description: "Xúc xích Ý cay nồng quyện phô mai", price: 140000, image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600" },
            { id: "p10", name: "Pizza Bò Băm Xốt Cà", category: "Thịt", description: "Bò băm xào thơm lừng với xốt cà chua tươi", price: 165000, image: "https://images.unsplash.com/photo-1593504049359-74330189a345?auto=format&fit=crop&w=600" },
            { id: "p11", name: "Pizza Bò Bít Tết Hảo Hạng", category: "Thịt", description: "Miếng bò bít tết thượng hạng thái lát mỏng, chín mềm", price: 230000, image: "https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?auto=format&fit=crop&w=600" },
            { id: "p12", name: "Pizza Gà Quay Mật Ong", category: "Thịt", description: "Thịt gà quay phủ mật ong ngọt dịu", price: 155000, image: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&w=600" },
            { id: "p13", name: "Pizza Pepperoni X2", category: "Thịt", description: "Pizza đặc trưng ngập tràn xúc xích Pepperoni mặn mặn", price: 145000, image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=600" },
            { id: "p14", name: "Pizza Thịt Nguội Hành Tây", category: "Thịt", description: "Thịt xông khói áp chảo giòn rụm kết hợp hành tây", price: 135000, image: "https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?auto=format&fit=crop&w=600" },

            // --- PHÔ MAI (6 món) ---
            { id: "p15", name: "Pizza Phô Mai Giòn", category: "Phô Mai", description: "Bánh pizza cơ bản nhất với lớp phô Mai nướng giòn rụm", price: 120000, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600" },
            { id: "p16", name: "Pizza Bốn Loại Phô Mai", category: "Phô Mai", description: "Cực phẩm kết hợp Mozzarella, Cheddar, Parmesan và Gouda", price: 190000, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600" },
            { id: "p17", name: "Pizza Phô Mai Bắp Ngọt", category: "Phô Mai", description: "Vị béo phô mai hòa quyện cùng bắp Mỹ giòn ngọt", price: 130000, image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=600" },
            { id: "p18", name: "Pizza Phô Mai Ngập Tràn", category: "Phô Mai", description: "Hấp dẫn với phần rìa độn phô mai phồng rộp dẻo mềm", price: 160000, image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=600" },
            { id: "p19", name: "Pizza Phô Mai Camembert", category: "Phô Mai", description: "Đỉnh cao vị giác từ phô mai nguyên bản Camembert", price: 210000, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600" },
            { id: "p20", name: "Pizza Phô Mai Mật Ong", category: "Phô Mai", description: "Sự bùng nổ hương vị mặn ngọt giữa phô mai và mật ong rừng", price: 155000, image: "https://images.unsplash.com/photo-1571407921644-83b5440ed3de?auto=format&fit=crop&w=600" },
        ];

        await User.insertMany(users);
        await Product.insertMany(products);

        console.log("Seeding thành công! Đã tạo 2 Users và 20 Pizzas được phân chia lại.");
    } catch (e) {
        console.error("Lỗi:", e);
    } finally {
        await mongoose.disconnect();
    }
}

seed();

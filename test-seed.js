import dbConnect from "./src/libs/mongodb.js";
import Product from "./src/libs/models/Product.js";
import User from "./src/libs/models/User.js";
import mongoose from "mongoose";

async function seed() {
    try {
        await dbConnect();
        
        await Product.deleteMany({});
        await User.deleteMany({});

        const users = [
            { id: "u1", name: "Admin Nghĩa", password: "123", role: "admin" },
            { id: "u2", name: "Customer Bình", password: "123", role: "user" }
        ];

        const products = [
            { id: "p1", name: "Pizza Phô Mai Giòn", description: "Bánh pizza với lớp phô mai nướng giòn rụm", price: 150000, image: "/img/ca-phe-kem-pho-mai.png" },
            { id: "p2", name: "Pizza Hải Sản Đào", description: "Hải sản tươi ngon kết hợp với đào tươi", price: 200000, image: "/img/bac-siu.png" },
            { id: "p3", name: "Pizza Sữa Cà Phê", description: "Sự sáng tạo độc đáo từ sữa và cà phê", price: 120000, image: "/img/ca-phe-sua.png" },
            { id: "p4", name: "Pizza Cacao Béo Thơm", description: "Bánh ngọt pizza phủ cacao", price: 140000, image: "/img/ca-cao-sua.png" },
            { id: "p5", name: "Pizza Đen Truyền Thống", description: "Cốt bánh đen đặc biệt với than tre", price: 160000, image: "/img/ca-phe-den.png" },
            { id: "p6", name: "Pizza Dừa Nhiệt Đới", description: "Hương vị dừa dứa nhiệt đới", price: 150000, image: "/img/ca-phe-dua.png" },
            { id: "p7", name: "Pizza Muối Biển", description: "Pizza với vị mằn mặn của muối biển", price: 140000, image: "/img/ca-phe-muoi.png" },
            { id: "p8", name: "Pizza Sữa Tươi Kem", description: "Ngập ngụa trong lớp sữa tươi và kem", price: 170000, image: "/img/sua-tuoi-ca-phe.png" }
        ];

        await User.insertMany(users);
        await Product.insertMany(products);

        console.log("Seeding thành công! Đã tạo 2 Users và 8 Pizzas.");
    } catch (e) {
        console.error("Lỗi:", e);
    } finally {
        await mongoose.disconnect();
    }
}
seed();

"use server"

import dbConnect from "@/libs/mongodb";
import Product from "@/libs/models/Product";

export async function getProductById(id) {
    try {
        await dbConnect();
        const product = await Product.findById(id).lean();
        if (!product) return null;
        return JSON.parse(JSON.stringify(product));
    } catch (error) {
        console.error("Error fetching product:", error);
        return null;
    }
}

export async function getAllProducts({ search = "", category = "", sort = "id", order = "asc", page = 1, limit = 8 } = {}) {
    try {
        await dbConnect();
        
        let filter = {};
        
        if (search) {
            filter.name = { $regex: search, $options: "i" };
        }
        
        if (category && category !== "Tất cả") {
            filter.category = category;
        }

        let sortOptions = {};
        sortOptions[sort] = order === 'desc' ? -1 : 1;

        const skip = (Number(page) - 1) * Number(limit);

        const totalProducts = await Product.countDocuments(filter);
        const products = await Product.find(filter)
            .sort(sortOptions)
            .skip(skip)
            .limit(Number(limit))
            .lean();

        const totalPages = Math.ceil(totalProducts / Number(limit));

        return {
            products: JSON.parse(JSON.stringify(products)),
            totalPages,
            currentPage: Number(page),
            totalProducts
        };
    } catch (error) {
        console.error("Error fetching products:", error);
        return { products: [], totalPages: 0, currentPage: 1, totalProducts: 0 };
    }
}

import mongoose from 'mongoose';

const OrderItemSchema = new mongoose.Schema({
    id: { type: String, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    image: { type: String }
});

const OrderSchema = new mongoose.Schema({
    orderId: { type: String, required: true, unique: true },
    customerName: { type: String, required: true },
    customerPhone: { type: String, required: true },
    customerAddress: { type: String, required: false }, // Cho phép bỏ trống nếu ăn tại quán
    orderType: { type: String, enum: ['delivery', 'dine_in'], default: 'delivery' },
    tableName: { type: String, default: null }, // Chứa tên bàn (ví dụ Bàn số 1)
    tableLocation: { type: String, default: null }, // Chứa vị trí bàn (ví dụ Tầng trệt)
    items: [OrderItemSchema],
    totalAmount: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'], default: 'pending' },
    paymentMethod: { type: String, default: 'bank_transfer' },
    paymentStatus: { type: String, enum: ['unpaid', 'paid'], default: 'unpaid' },
    createdAt: { type: Date, default: Date.now }
});

if (mongoose.models.Order) {
    delete mongoose.models.Order;
}

export default mongoose.models.Order || mongoose.model('Order', OrderSchema);

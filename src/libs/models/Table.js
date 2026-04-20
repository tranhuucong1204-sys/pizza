import mongoose from 'mongoose';

const TableSchema = new mongoose.Schema({
    id: { type: Number, required: true },
    name: { type: String, required: true },
    location: { type: String, required: true },
    description: { type: String }
});

export default mongoose.models.Table || mongoose.model('Table', TableSchema);

import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  type: String,
  name: String,
  price: Number,
});

export default mongoose.model('Product', ProductSchema);

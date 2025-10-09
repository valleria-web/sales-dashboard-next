import mongoose from 'mongoose';

const SaleSchema = new mongoose.Schema({
  date: String,
  products: Array,
  client: Object,
  total: Number,
});

export default mongoose.model('Sale', SaleSchema);

import mongoose from 'mongoose';

const ClientSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true }
});

export default mongoose.model('Client', ClientSchema);

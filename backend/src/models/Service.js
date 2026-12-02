import mongoose from 'mongoose';
import { localized } from './localized.js';

const serviceSchema = new mongoose.Schema(
  {
    title: localized(true),
    description: localized(true),
    icon: { type: String, default: 'web' }, // web | store | system | gym | support
    order: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Service', serviceSchema);

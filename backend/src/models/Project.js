import mongoose from 'mongoose';
import { localized } from './localized.js';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: localized(true),
    description: localized(true),
    image: { type: String, default: '' }, // URL de la captura
    url: { type: String, default: '' }, // link al proyecto en vivo
    demo: { type: Boolean, default: false }, // true = demo propia, false = web de un cliente real
    tags: [{ type: String, trim: true }],
    order: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);

import mongoose from 'mongoose';
import { localized } from './localized.js';

const postSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: localized(true),
    excerpt: localized(),
    content: localized(true),
    cover: { type: String, default: '' },
    author: { type: String, default: '' },
    published: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('Post', postSchema);

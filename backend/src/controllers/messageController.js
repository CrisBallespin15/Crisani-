import Message from '../models/Message.js';
import { notifyNewMessage } from '../services/notify.js';

// POST /api/messages (público, desde el formulario de contacto)
export async function createMessage(req, res, next) {
  try {
    const { name, contact, business, message } = req.body;
    const created = await Message.create({ name, contact, business, message });
    // Avisamos por WhatsApp antes de responder (en Vercel, lo que queda después de responder se corta)
    await notifyNewMessage(created);
    res.status(201).json({ ok: true, id: created._id });
  } catch (err) {
    next(err);
  }
}

// GET /api/messages (admin)
export async function listMessages(req, res, next) {
  try {
    res.json(await Message.find().sort({ createdAt: -1 }));
  } catch (err) {
    next(err);
  }
}

// PATCH /api/messages/:id/read (admin)
export async function toggleRead(req, res, next) {
  try {
    const msg = await Message.findById(req.params.id);
    if (!msg) return res.status(404).json({ error: 'No encontrado' });
    msg.read = !msg.read;
    await msg.save();
    res.json(msg);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/messages/:id (admin)
export async function deleteMessage(req, res, next) {
  try {
    await Message.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}

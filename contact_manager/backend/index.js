const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection (Serverless-optimized: reuse connection if it exists)
const MONGODB_URI = "mongodb+srv://mahika1890be23_db_user:IDsFlR6NYCjq3aoz@cluster0.c0dofzo.mongodb.net/contact_manager?retryWrites=true&w=majority&appName=Cluster0";

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) return;
  return mongoose.connect(MONGODB_URI);
};

// Contact Model
const ContactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
}, { timestamps: true });

// Prevent model overwrite in serverless environment
const Contact = mongoose.models.Contact || mongoose.model('Contact', ContactSchema);

// --- API Routes ---

// Get all contacts
app.get('/api/contacts', async (req, res) => {
  try {
    await connectDB();
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json(contacts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a contact
app.post('/api/contacts', async (req, res) => {
  try {
    await connectDB();
    const { name, email, phone } = req.body;
    if (!name || !email || !phone) return res.status(400).json({ message: 'Missing fields' });
    
    const contact = await Contact.create({ name, email, phone });
    res.status(201).json(contact);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update a contact
app.put('/api/contacts/:id', async (req, res) => {
  try {
    await connectDB();
    const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!contact) return res.status(404).json({ message: 'Not found' });
    res.status(200).json(contact);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete a contact
app.delete('/api/contacts/:id', async (req, res) => {
  try {
    await connectDB();
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) return res.status(404).json({ message: 'Not found' });
    res.status(200).json({ id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// EXPORT the App for Vercel Serverless! Note: `app.listen()` is deliberately omitted.
module.exports = app;

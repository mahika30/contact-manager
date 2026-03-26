import React, { useState, useEffect } from 'react';
import { UserPlus, Save, X } from 'lucide-react';

const ContactForm = ({ addContact, updateContact, editingContact, setEditingContact }) => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingContact) {
      setFormData(editingContact);
    } else {
      setFormData({ name: '', email: '', phone: '' });
    }
  }, [editingContact]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      setError('Please fill in all fields');
      return;
    }
    setError('');
    if (editingContact) {
      updateContact(formData);
    } else {
      addContact(formData);
    }
    setFormData({ name: '', email: '', phone: '' });
  };

  const cancelEdit = () => {
    setEditingContact(null);
    setFormData({ name: '', email: '', phone: '' });
    setError('');
  };

  return (
    <div className="form-container glass-panel">
      <h2>{editingContact ? 'Edit Contact' : 'Add New Contact'}</h2>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
          />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
          />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+1 234 567 8900"
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingContact ? (
              <><Save size={18} /> Update</>
            ) : (
              <><UserPlus size={18} /> Add Contact</>
            )}
          </button>
          {editingContact && (
            <button type="button" className="btn btn-secondary" onClick={cancelEdit}>
              <X size={18} /> Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ContactForm;

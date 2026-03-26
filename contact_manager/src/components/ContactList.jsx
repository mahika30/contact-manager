import React from 'react';
import { Edit2, Trash2, User, Phone, Mail } from 'lucide-react';

const ContactList = ({ contacts, deleteContact, setEditingContact }) => {
  if (contacts.length === 0) {
    return (
      <div className="empty-state glass-panel">
        <User size={48} className="empty-icon" />
        <p>No contacts found. Add one above!</p>
      </div>
    );
  }

  return (
    <div className="contact-list">
      {contacts.map((contact) => (
        <div key={contact._id} className="contact-card glass-panel fade-in">
          <div className="contact-info">
            <h3 className="contact-name">{contact.name}</h3>
            <div className="contact-detail">
              <Mail size={16} />
              <span>{contact.email}</span>
            </div>
            <div className="contact-detail">
              <Phone size={16} />
              <span>{contact.phone}</span>
            </div>
          </div>
          <div className="contact-actions">
            <button
              className="action-btn edit-btn"
              onClick={() => setEditingContact(contact)}
              title="Edit Contact"
            >
              <Edit2 size={18} />
            </button>
            <button
              className="action-btn delete-btn"
              onClick={() => deleteContact(contact._id)}
              title="Delete Contact"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactList;

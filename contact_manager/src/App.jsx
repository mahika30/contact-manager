import React, { useState, useEffect } from 'react';
import api from './api/axios';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import { Users } from 'lucide-react';

function App() {
  const [contacts, setContacts] = useState([]);
  const [editingContact, setEditingContact] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await api.get('/');
      setContacts(response.data);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching contacts:', error);
      setIsLoading(false);
    }
  };

  const addContact = async (contactInfo) => {
    try {
      const response = await api.post('/', contactInfo);
      setContacts([response.data, ...contacts]);
    } catch (error) {
      console.error('Error adding contact:', error);
    }
  };

  const updateContact = async (contactInfo) => {
    try {
      const response = await api.put(`/${contactInfo._id}`, contactInfo);
      setContacts(
        contacts.map((contact) =>
          contact._id === contactInfo._id ? response.data : contact
        )
      );
      setEditingContact(null);
    } catch (error) {
      console.error('Error updating contact:', error);
    }
  };

  const deleteContact = async (id) => {
    try {
      if (window.confirm('Are you sure you want to delete this contact?')) {
        await api.delete(`/${id}`);
        setContacts(contacts.filter((contact) => contact._id !== id));
      }
    } catch (error) {
      console.error('Error deleting contact:', error);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header glass-panel fade-in">
        <Users size={32} className="header-icon" />
        <h1>Contact Manager</h1>
      </header>

      <main className="app-main">
        <section className="form-section fade-in">
          <ContactForm
            addContact={addContact}
            updateContact={updateContact}
            editingContact={editingContact}
            setEditingContact={setEditingContact}
          />
        </section>
        
        <section className="list-section fade-in">
          <h2>Your Contacts ({contacts.length})</h2>
          {isLoading ? (
            <div className="loading">Loading contacts...</div>
          ) : (
            <ContactList
              contacts={contacts}
              deleteContact={deleteContact}
              setEditingContact={setEditingContact}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;

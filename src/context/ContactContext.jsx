import { createContext, useContext, useState, useEffect } from 'react';
import { contactAPI } from '../services/api';
import { useToast } from './ToastContext';

const ContactContext = createContext();

export const useContacts = () => {
  const context = useContext(ContactContext);
  if (!context) {
    throw new Error('useContacts must be used within ContactProvider');
  }
  return context;
};

export const ContactProvider = ({ children }) => {
  const [contacts, setContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const { showSuccess, showError } = useToast();

  // Fetch all contacts
  const fetchContacts = async () => {
    setLoading(true);
    try {
      const data = await contactAPI.getAll();
      setContacts(data);
      setFilteredContacts(data);
    } catch (error) {
      showError('Failed to fetch contacts');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Add new contact
  const addContact = async (contact) => {
    setLoading(true);
    try {
      const newContact = await contactAPI.create(contact);
      setContacts((prev) => [...prev, newContact]);
      showSuccess('Contact added successfully');
      return newContact;
    } catch (error) {
      showError('Failed to add contact');
      console.error(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Update contact
  const updateContact = async (id, contact) => {
    setLoading(true);
    try {
      const updated = await contactAPI.update(id, contact);
      setContacts((prev) =>
        prev.map((c) => (c.id === id ? updated : c))
      );
      showSuccess('Contact updated successfully');
      return updated;
    } catch (error) {
      showError('Failed to update contact');
      console.error(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Delete contact
  const deleteContact = async (id) => {
    setLoading(true);
    try {
      await contactAPI.delete(id);
      setContacts((prev) => prev.filter((c) => c.id !== id));
      showSuccess('Contact deleted successfully');
    } catch (error) {
      showError('Failed to delete contact');
      console.error(error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Toggle favorite
  const toggleFavorite = async (id) => {
    try {
      const contact = contacts.find((c) => c.id === id);
      const updated = await contactAPI.update(id, {
        ...contact,
        isFavorite: !contact.isFavorite,
      });
      setContacts((prev) =>
        prev.map((c) => (c.id === id ? updated : c))
      );
    } catch (error) {
      showError('Failed to update favorite');
      console.error(error);
    }
  };

  // Search contacts
  const searchContacts = (query) => {
    setSearchQuery(query);
  };

  // Sort contacts
  const sortContacts = (sortType) => {
    setSortBy(sortType);
  };

  // Apply search and sort
  useEffect(() => {
    let result = [...contacts];

    // Apply search
    if (searchQuery) {
      result = result.filter(
        (contact) =>
          contact.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          contact.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          contact.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
          contact.phone.includes(searchQuery)
      );
    }

    // Apply sort
    switch (sortBy) {
      case 'firstName':
        result.sort((a, b) => a.firstName.localeCompare(b.firstName));
        break;
      case 'lastName':
        result.sort((a, b) => a.lastName.localeCompare(b.lastName));
        break;
      case 'oldest':
        result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      default:
        break;
    }

    setFilteredContacts(result);
  }, [contacts, searchQuery, sortBy]);

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <ContactContext.Provider
      value={{
        contacts,
        filteredContacts,
        loading,
        searchQuery,
        sortBy,
        fetchContacts,
        addContact,
        updateContact,
        deleteContact,
        toggleFavorite,
        searchContacts,
        sortContacts,
      }}
    >
      {children}
    </ContactContext.Provider>
  );
};
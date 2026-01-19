import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useContacts } from '../../context/ContactContext';
import DeleteConfirmModal from '../common/DeleteConfirmModal';
import Pagination from '../common/Pagination';

const ContactTable = () => {
  const { filteredContacts, deleteContact, toggleFavorite } = useContacts();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentContacts = filteredContacts.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredContacts.length / itemsPerPage);

  const handleDeleteClick = (contact) => {
    setSelectedContact(contact);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    if (selectedContact) {
      await deleteContact(selectedContact.id);
      setShowDeleteModal(false);
      setSelectedContact(null);
    }
  };

  const handleFavoriteClick = (id) => {
    toggleFavorite(id);
  };

  return (
    <>
      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">
                <i className="fa fa-star text-warning"></i>
              </th>
              <th scope="col">First Name</th>
              <th scope="col">Last Name</th>
              <th scope="col">Email</th>
              <th scope="col">Phone</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentContacts.map((contact, index) => (
              <tr key={contact.id}>
                <td>{indexOfFirstItem + index + 1}</td>
                <td>
                  <button
                    className="btn btn-sm btn-link p-0"
                    onClick={() => handleFavoriteClick(contact.id)}
                  >
                    <i
                      className={`fa fa-star ${
                        contact.isFavorite ? 'text-warning' : 'text-muted'
                      }`}
                    ></i>
                  </button>
                </td>
                <td>{contact.firstName}</td>
                <td>{contact.lastName}</td>
                <td>{contact.email}</td>
                <td>{contact.phone}</td>
                <td>
                  <Link
                    to={`/contact/${contact.id}`}
                    className="btn btn-sm btn-outline-info me-1"
                    title="Show"
                  >
                    <i className="fa fa-eye"></i>
                  </Link>
                  <Link
                    to={`/edit/${contact.id}`}
                    className="btn btn-sm btn-outline-secondary me-1"
                    title="Edit"
                  >
                    <i className="fa fa-edit"></i>
                  </Link>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    title="Delete"
                    onClick={() => handleDeleteClick(contact)}
                  >
                    <i className="fa fa-times"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      <DeleteConfirmModal
        show={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteConfirm}
        contactName={
          selectedContact
            ? `${selectedContact.firstName} ${selectedContact.lastName}`
            : ''
        }
      />
    </>
  );
};

export default ContactTable;
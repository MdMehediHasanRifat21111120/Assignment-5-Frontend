import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useContacts } from '../../context/ContactContext';
import DeleteConfirmModal from '../common/DeleteConfirmModal';

const ContactDetails = ({ contact }) => {
  const navigate = useNavigate();
  const { deleteContact } = useContacts();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleDelete = async () => {
    await deleteContact(contact.id);
    setShowDeleteModal(false);
    navigate('/');
  };

  return (
    <>
      <div className="row">
        <div className="col-md-12">
          <div className="mb-3 row">
            <label className="col-md-3 col-form-label">
              <strong>First Name</strong>
            </label>
            <div className="col-md-9">
              <p className="form-control-plaintext text-muted">
                {contact.firstName}
              </p>
            </div>
          </div>

          <div className="mb-3 row">
            <label className="col-md-3 col-form-label">
              <strong>Last Name</strong>
            </label>
            <div className="col-md-9">
              <p className="form-control-plaintext text-muted">
                {contact.lastName}
              </p>
            </div>
          </div>

          <div className="mb-3 row">
            <label className="col-md-3 col-form-label">
              <strong>Email</strong>
            </label>
            <div className="col-md-9">
              <p className="form-control-plaintext text-muted">
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </p>
            </div>
          </div>

          <div className="mb-3 row">
            <label className="col-md-3 col-form-label">
              <strong>Phone</strong>
            </label>
            <div className="col-md-9">
              <p className="form-control-plaintext text-muted">
                <a href={`tel:${contact.phone}`}>{contact.phone}</a>
              </p>
            </div>
          </div>

          <div className="mb-3 row">
            <label className="col-md-3 col-form-label">
              <strong>Address</strong>
            </label>
            <div className="col-md-9">
              <p className="form-control-plaintext text-muted">
                {contact.address || 'N/A'}
              </p>
            </div>
          </div>

          {contact.isFavorite && (
            <div className="mb-3 row">
              <div className="col-md-9 offset-md-3">
                <span className="badge bg-warning">
                  <i className="fa fa-star"></i> Favorite
                </span>
              </div>
            </div>
          )}

          <hr />

          <div className="mb-0 row">
            <div className="col-md-9 offset-md-3">
              <Link
                to={`/edit/${contact.id}`}
                className="btn btn-info me-2"
              >
                <i className="fa fa-edit"></i> Edit
              </Link>
              <button
                className="btn btn-danger me-2"
                onClick={() => setShowDeleteModal(true)}
              >
                <i className="fa fa-trash"></i> Delete
              </button>
              <Link to="/" className="btn btn-outline-secondary">
                <i className="fa fa-arrow-left"></i> Back
              </Link>
            </div>
          </div>
        </div>
      </div>

      <DeleteConfirmModal
        show={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        contactName={`${contact.firstName} ${contact.lastName}`}
      />
    </>
  );
};

export default ContactDetails;
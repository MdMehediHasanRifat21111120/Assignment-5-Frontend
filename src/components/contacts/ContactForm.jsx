import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { validateContact } from '../../utils/validation';

const ContactForm = ({ initialData, onSubmit, isEdit = false }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validation = validateContact(formData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    try {
      await onSubmit(formData);
      navigate('/');
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="row">
        <div className="col-md-12">
          <div className="mb-3 row">
            <label htmlFor="firstName" className="col-md-3 col-form-label">
              First Name <span className="text-danger">*</span>
            </label>
            <div className="col-md-9">
              <input
                type="text"
                name="firstName"
                id="firstName"
                className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                value={formData.firstName}
                onChange={handleChange}
              />
              {errors.firstName && (
                <div className="invalid-feedback">{errors.firstName}</div>
              )}
            </div>
          </div>

          <div className="mb-3 row">
            <label htmlFor="lastName" className="col-md-3 col-form-label">
              Last Name <span className="text-danger">*</span>
            </label>
            <div className="col-md-9">
              <input
                type="text"
                name="lastName"
                id="lastName"
                className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                value={formData.lastName}
                onChange={handleChange}
              />
              {errors.lastName && (
                <div className="invalid-feedback">{errors.lastName}</div>
              )}
            </div>
          </div>

          <div className="mb-3 row">
            <label htmlFor="email" className="col-md-3 col-form-label">
              Email <span className="text-danger">*</span>
            </label>
            <div className="col-md-9">
              <input
                type="email"
                name="email"
                id="email"
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && (
                <div className="invalid-feedback">{errors.email}</div>
              )}
            </div>
          </div>

          <div className="mb-3 row">
            <label htmlFor="phone" className="col-md-3 col-form-label">
              Phone <span className="text-danger">*</span>
            </label>
            <div className="col-md-9">
              <input
                type="text"
                name="phone"
                id="phone"
                className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                value={formData.phone}
                onChange={handleChange}
              />
              {errors.phone && (
                <div className="invalid-feedback">{errors.phone}</div>
              )}
            </div>
          </div>

          <div className="mb-3 row">
            <label htmlFor="address" className="col-md-3 col-form-label">
              Address
            </label>
            <div className="col-md-9">
              <textarea
                name="address"
                id="address"
                rows="3"
                className="form-control"
                value={formData.address}
                onChange={handleChange}
              ></textarea>
            </div>
          </div>

          <hr />

          <div className="mb-0 row">
            <div className="col-md-9 offset-md-3">
              <button type="submit" className="btn btn-primary me-2">
                {isEdit ? 'Update' : 'Save'}
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => navigate('/')}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default ContactForm;
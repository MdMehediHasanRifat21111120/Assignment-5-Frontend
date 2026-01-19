import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useContacts } from '../context/ContactContext';
import ContactForm from '../components/contacts/ContactForm';
import Loader from '../components/common/Loader';
import { contactAPI } from '../services/api';

const EditContactPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updateContact } = useContacts();
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const data = await contactAPI.getById(id);
        setContact(data);
      } catch (error) {
        console.error('Error fetching contact:', error);
        navigate('/');
      } finally {
        setLoading(false);
      }
    };

    fetchContact();
  }, [id, navigate]);

  const handleSubmit = async (formData) => {
    await updateContact(id, formData);
  };

  if (loading) {
    return <Loader />;
  }

  if (!contact) {
    return null;
  }

  return (
    <main className="py-5">
      <div className="container">
        <div className="row justify-content-md-center">
          <div className="col-md-8">
            <div className="card">
              <div className="card-header">
                <h4 className="mb-0">Edit Contact</h4>
              </div>
              <div className="card-body">
                <ContactForm
                  initialData={contact}
                  onSubmit={handleSubmit}
                  isEdit={true}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default EditContactPage;
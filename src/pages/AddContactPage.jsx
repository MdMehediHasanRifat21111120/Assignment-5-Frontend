import { useContacts } from '../context/ContactContext';
import ContactForm from '../components/contacts/ContactForm';

const AddContactPage = () => {
  const { addContact } = useContacts();

  const handleSubmit = async (formData) => {
    await addContact(formData);
  };

  return (
    <main className="py-5">
      <div className="container">
        <div className="row justify-content-md-center">
          <div className="col-md-8">
            <div className="card">
              <div className="card-header">
                <h4 className="mb-0">Add New Contact</h4>
              </div>
              <div className="card-body">
                <ContactForm onSubmit={handleSubmit} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AddContactPage;
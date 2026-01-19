import ContactList from '../components/contacts/ContactList';

const HomePage = () => {
  return (
    <main className="py-5">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <ContactList />
          </div>
        </div>
      </div>
    </main>
  );
};

export default HomePage;
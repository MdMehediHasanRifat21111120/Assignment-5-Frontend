import { Link } from 'react-router-dom';
import { useContacts } from '../../context/ContactContext';
import SearchBar from '../common/SearchBar';
import FilterDropdown from '../common/FilterDropdown';
import ContactTable from './ContactTable';
import EmptyState from '../common/EmptyState';
import Loader from '../common/Loader';

const ContactList = () => {
  const { filteredContacts, loading } = useContacts();

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="card">
      <div className="card-header">
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
          <h2 className="mb-0">All Contacts</h2>
          <SearchBar />
          <div>
            <Link to="/add" className="btn btn-success">
              <i className="fa fa-plus-circle"></i> Add New
            </Link>
          </div>
        </div>
      </div>
      <div className="d-flex align-items-center justify-content-between p-3">
        <FilterDropdown />
      </div>
      <div className="card-body">
        {filteredContacts.length === 0 ? (
          <EmptyState />
        ) : (
          <ContactTable />
        )}
      </div>
    </div>
  );
};

export default ContactList;
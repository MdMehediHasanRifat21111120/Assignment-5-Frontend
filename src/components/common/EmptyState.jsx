import { Link } from 'react-router-dom';

const EmptyState = ({ message, showAddButton = true }) => {
  return (
    <div className="text-center py-5">
      <i className="fa fa-address-book-o fa-5x text-muted mb-3"></i>
      <h4 className="text-muted">{message || 'No contacts found'}</h4>
      {showAddButton && (
        <Link to="/add" className="btn btn-success mt-3">
          <i className="fa fa-plus-circle"></i> Add Your First Contact
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
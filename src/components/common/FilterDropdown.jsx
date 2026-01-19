import { useContacts } from '../../context/ContactContext';

const FilterDropdown = () => {
  const { sortBy, sortContacts } = useContacts();

  const handleChange = (e) => {
    sortContacts(e.target.value);
  };

  return (
    <div className="d-flex align-items-center gap-3">
      <div className="fs-5">
        <i className="fa fa-filter text-success"></i> <strong>Filter</strong>
      </div>
      <select
        className="form-select"
        value={sortBy}
        onChange={handleChange}
        style={{ width: '200px' }}
      >
        <option value="default">Default</option>
        <option value="firstName">First Name (A → Z)</option>
        <option value="lastName">Last Name (A → Z)</option>
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
      </select>
    </div>
  );
};

export default FilterDropdown;
import { useState } from 'react';
import { useContacts } from '../../context/ContactContext';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const { searchContacts } = useContacts();

  const handleSearch = (e) => {
    e.preventDefault();
    searchContacts(query);
  };

  const handleChange = (e) => {
    setQuery(e.target.value);
    if (e.target.value === '') {
      searchContacts('');
    }
  };

  return (
    <form onSubmit={handleSearch} className="input-group w-50">
      <input
        type="text"
        className="form-control"
        placeholder="Search contact"
        value={query}
        onChange={handleChange}
      />
      <button className="btn btn-success" type="submit">
        Search
      </button>
    </form>
  );
};

export default SearchBar;
import React from 'react';

interface SearchBarProps {
  searchTerm: string;    // Current search value from parent state
  onSearchChange: (term: string) => void;    // Callback function to update parent state
}

const SearchBar: React.FC<SearchBarProps> = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="mb-4">
      <div className="row">
        <div className="col-md-6">
          <div className="input-group">
            <span className="input-group-text">
              <i className="bi bi-search">🔍</i>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)} // Update parent state on input change
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
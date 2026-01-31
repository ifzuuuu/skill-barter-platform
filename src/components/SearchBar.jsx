import { Search } from 'lucide-react';
import '../styles/SearchBar.css';


function SearchBar({ value, onChange, placeholder = 'Search for skills...' }) {
  return (
    <div className="search-bar">
      <Search size={20} className="search-icon" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="search-input"
      />
    </div>
  );
}

export default SearchBar;

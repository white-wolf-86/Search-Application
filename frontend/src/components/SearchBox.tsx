import React, { useState } from "react";

interface SearchBoxProps {
  onSearch: (queryText: string) => void;
}

const SearchBox: React.FC<SearchBoxProps> = ({ onSearch }) => {
  const [searchText, setSearchText] = useState("");

  const handleSearch = () => {
    if (!searchText.trim()) return;
    onSearch(searchText.trim());
    setSearchText("");
  };

  return (
    <div>
      <input
        type="text"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        placeholder="Type your query..."
        className="w-full border p-2 rounded mb-2"
      />
      <button
        onClick={handleSearch}
        className="w-full bg-blue-500 text-white py-2 rounded"
      >
        Search
      </button>
    </div>
  );
};

export default SearchBox;

import React, { useState } from "react";
import axios from "axios";
import SearchBox from "../components/SearchBox";

interface Query {
  query_text: string;
  created_by?: string;
}

const SearchPage: React.FC = () => {
  const [pendingSearches, setPendingSearches] = useState<Query[]>([]);
  const createdBy = "manoj";

  const handleSearch = async (queryText: string) => {
    const newSearch = { query_text: queryText, created_by: createdBy };
    const updatedSearches = [...pendingSearches, newSearch];
    setPendingSearches(updatedSearches);

    if (updatedSearches.length == 10) {
      try {
        await axios.post("http://localhost:3000/search/save", { 
          queries: updatedSearches,
        });
        setPendingSearches([]);
      } catch (err) {
        console.error("Error saving searches:", err);
      }
    }
  };

  return (
    <div>
      <SearchBox onSearch={handleSearch} />
      <p className="mt-2 text-gray-500">
        Pending searches: {pendingSearches.length} / 10
      </p>
    </div>
  );
};

export default SearchPage;

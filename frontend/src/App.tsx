import React, { useState } from "react";
import SearchPage from "./pages/SearchPage";
import QueriesPage from "./pages/QueriesPage";

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("search");

  return (
    <div className="max-w-md mx-auto mt-10 p-4 border rounded shadow">
      <div className="flex justify-between mb-4">
        <button
          className={`px-4 py-2 rounded ${
            activeTab === "search" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
          onClick={() => setActiveTab("search")}
        >
          Search
        </button>
        <button
          className={`px-4 py-2 rounded ${
            activeTab === "queries" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
          onClick={() => setActiveTab("queries")}
        >
          Queries
        </button>
      </div>

      {activeTab === "search" && <SearchPage />}
      {activeTab === "queries" && <QueriesPage />}
    </div>
  );
};

export default App;

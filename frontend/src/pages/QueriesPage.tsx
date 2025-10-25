import React, { useEffect, useState } from "react";
import axios from "axios";
import QueryList from "../components/QueryList";

const QueriesPage: React.FC = () => {
  const [queries, setQueries] = useState<string[]>([]);

  const fetchQueries = async () => {
    try {
      const res = await axios.get("http://localhost:3000/search/details");
      setQueries(res.data);
    } catch (err) {
      console.error("Error fetching queries:", err);
    }
  };

  useEffect(() => {
    fetchQueries();
  }, []);

  return (
    <div>
      <h2 className="font-bold mb-2">All Queries</h2>
      <QueryList queries={queries} />
    </div>
  );
};

export default QueriesPage;

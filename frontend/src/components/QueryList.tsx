import React from "react";

interface QueryListProps {
  queries: string[];
}

const QueryList: React.FC<QueryListProps> = ({ queries }) => {
  if (queries.length === 0) return <p>No queries found.</p>;

  return (
    <ul className="list-disc list-inside">
      {queries.map((q, idx) => (
        <li key={idx}>{q}</li>
      ))}
    </ul>
  );
};

export default QueryList;

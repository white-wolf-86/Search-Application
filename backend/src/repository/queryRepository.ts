import { pool } from "./db";
import format from "pg-format";

// Bulk insert queries safely using pg-format
export const insertQueriesBulk = async (queries: { query_text: string; created_by?: string }[]) => {
  if (!queries || queries.length === 0) return [];

  try {
    const values = queries.map(q => [q.query_text, q.created_by || "system"]);

    const insertQuery = format(
      `INSERT INTO search_queries (query, created_by) VALUES %L RETURNING *;`,
      values
    );

    const result = await pool.query(insertQuery);
    return result.rows;
  } catch (error) {
    console.error('Database insert error:', error);
    throw new Error('Failed to insert queries');
  }
};

// Fetch all query_text
export const getAllQueries = async (): Promise<string[]> => {
  try {
    const result = await pool.query(
      `SELECT query FROM search_queries ORDER BY created_date DESC`
    );
    return result.rows.map((row:any) => row.query);
  } catch (error) {
    console.error('Database fetch error:', error);
    throw new Error('Failed to fetch queries');
  }
};

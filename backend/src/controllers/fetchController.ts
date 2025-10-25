import { Request, Response } from "express";
import { getAllQueries } from "../repository/queryRepository";

// GET /api/queries — return list of query_text only
export const fetchQueries = async (_req: Request, res: Response) => {
  try {
    const queries = await getAllQueries();
    res.status(200).json(queries);
    return
  } catch (err) {
    console.error("Error fetching queries:", err);
    res.status(500).json({ message: "Internal server error" });
    return
  }
};

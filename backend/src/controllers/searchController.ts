import { Request, Response } from "express";
import { insertQueriesBulk } from "../repository/queryRepository";

export default async function saveQueries(req: Request, res: Response) {
  try {
    const { queries } = req.body;

    if (!queries || !Array.isArray(queries) || queries.length === 0) {
      return res.status(400).json({ message: "queries array is required" });
    }

    const insertedRows = await insertQueriesBulk(queries);
    res.status(201).json(insertedRows);
    return
  } catch (err) {
    console.error("Error inserting queries:", err);
    res.status(500).json({ message: "Internal server error" });
    return
  }
}

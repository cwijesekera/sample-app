"use client";
import { useEffect, useState } from "react";
import { HistoryItem } from "./types";

export default function Home() {
  const [date, setDate] = useState<string>("");
  const [historyList, setHistoryList] = useState<HistoryItem[]>([]);

  useEffect(() => {
  const loadHistory = async () => {
    try {
      const historyData = await getHistory();
      setHistoryList(historyData);
    } catch (error) {
      console.error("Failed to load history", error);
    }
  };

  loadHistory();
}, []);

  // const getCarbonIndex = async () => {
  //   const res = await fetch("/api/lookup");
  //   console.log(res);
  // };

  const getCarbonIndex = async () => {
  const res = await fetch("/api/lookup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ date }),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch carbon index");
  }

  return res.json();
};

  const getHistory = async (): Promise<HistoryItem[]> => {
    const res = await fetch("/api/history");
    if (!res.ok) {
      throw new Error("Failed to fetch history");
    }
    return res.json();
  };

  const lookupCarbonIndex = async () => {
    try {
      const carbonIndexData = await getCarbonIndex();
      const historyData: HistoryItem[] = await getHistory();
      setHistoryList(historyData);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-10">
      <main>
        <h1 className="text-5xl font-bold mb-10">Carbon Index App</h1>
        <input
          className="mb-10 mr-10"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button
          onClick={() => {
            lookupCarbonIndex();
          }}
        >
          Check Carbon Index
        </button>

        <h2 className="text-3xl font-bold mt-10 mb-2">Lookup History</h2>
        <hr className="mb-10" />
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Score</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(historyList) &&
              historyList.map((item, i) => (
                <tr key={i}>
                  <td>{item.date}</td>
                  <td>{item.description}</td>
                  <td>{item.score}</td>
                  <td>{item.timestamp}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}

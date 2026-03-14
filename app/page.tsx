"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [data, setData] = useState<any>(null);
  const [message, setMessage] = useState("");

  const fetchData = async () => {
    const res = await fetch("/api/streak");
    const json = await res.json();
    setData(json);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const markStudy = async () => {
    const res = await fetch("/api/study", {
      method: "POST",
    });

    const json = await res.json();
    setMessage(json.message);

    fetchData();
  };

  if (!data) return <div className="p-10">Loading...</div>;

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="bg-white shadow-xl p-10 rounded-xl w-96 text-center">

        <h1 className="text-2xl font-bold mb-6">
          Daily Learning Tracker
        </h1>

        <p className="mb-2">Current Streak: {data.streak} days</p>
        <p className="mb-2">Total Study Days: {data.totalDays}</p>
        <p className="mb-4">Last Studied: {data.lastStudy || "No data"}</p>

        <button
          onClick={markStudy}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          I Studied Today
        </button>

        {message && (
          <p className="mt-4 text-green-600">{message}</p>
        )}

      </div>
    </main>
  );
}
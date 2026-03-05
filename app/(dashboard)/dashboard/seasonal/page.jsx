"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function SeasonalMedicinesPage() {
  const [season, setSeason] = useState("");
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSeasonal = async () => {
      try {
        const res = await axios.get("/api/seasonal");

        console.log("Seasonal Data:", res.data); // Debug

        setSeason(res.data.season);
        setMedicines(res.data.medicines);
      } catch (err) {
        console.error("Error loading seasonal medicines", err);
      } finally {
        setLoading(false);
      }
    };

    loadSeasonal();
  }, []);

  if (loading) {
    return (
      <div className="p-10 text-center text-xl">
        Loading seasonal medicines...
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">
        Seasonal Medicines — {season}
      </h1>

      {medicines.length === 0 ? (
        <p className="text-gray-600">No medicines found for this season.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {medicines.map((med) => (
            <div
              key={med.name}
              className="p-4 border rounded-xl shadow-sm bg-white"
            >
              <h2 className="font-bold text-xl">{med.name}</h2>
              <p className="text-gray-500">Used: {med.used} times</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

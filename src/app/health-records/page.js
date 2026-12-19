
"use client";

import { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function HealthRecords() {
  const [record, setRecord] = useState({
    animalName: "",
    condition: "",
    symptoms: "",
    treatment: "",
    date: "",
  });

  const [records, setRecords] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const savedRecords = JSON.parse(
      localStorage.getItem("pawcareHealthRecords") || "[]"
    );
    setRecords(savedRecords);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (
      !record.animalName.trim() ||
      !record.condition ||
      !record.symptoms.trim() ||
      !record.date
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    const today = new Date().toISOString().split("T")[0];

    if (record.date > today) {
      setError("Please select a valid date (not in the future).");
      return;
    }

    const updatedRecords = [
      ...records,
      {
        ...record,
        animalName: record.animalName.trim(),
        id: Date.now(),
      },
    ];

    localStorage.setItem(
      "pawcareHealthRecords",
      JSON.stringify(updatedRecords)
    );

    setRecords(updatedRecords);
    setSuccess("Health record saved successfully! 🐾");

    setRecord({
      animalName: "",
      condition: "",
      symptoms: "",
      treatment: "",
      date: "",
    });
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#fffaf7] p-6 md:p-8">
        <h1 className="text-4xl font-bold text-center text-[#765447] mb-4">
          Animal Health Records ❤️
        </h1>

        <p className="text-center text-[#a47769] mb-10">
          Record and monitor the health of animals under your care.
        </p>

        <form
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-md space-y-5"
        >
          <input
            type="text"
            placeholder="Animal Name"
            value={record.animalName}
            onChange={(e) =>
              setRecord({ ...record, animalName: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
            required
          />

          <select
            value={record.condition}
            onChange={(e) =>
              setRecord({ ...record, condition: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
            required
          >
            <option value="">Select Health Condition</option>
            <option value="Healthy">Healthy</option>
            <option value="Needs Attention">Needs Attention</option>
            <option value="Under Treatment">Under Treatment</option>
          </select>

          <textarea
            placeholder="Symptoms or observations"
            value={record.symptoms}
            onChange={(e) =>
              setRecord({ ...record, symptoms: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
            required
          />

          <textarea
            placeholder="Treatment or caretaker notes (optional)"
            value={record.treatment}
            onChange={(e) =>
              setRecord({ ...record, treatment: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="date"
            max={new Date().toISOString().split("T")[0]}
            value={record.date}
            onChange={(e) =>
              setRecord({ ...record, date: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
            required
          />

          {error && (
            <p className="bg-red-50 text-red-700 p-3 rounded-lg">
              {error}
            </p>
          )}

          {success && (
            <p className="bg-green-50 text-green-700 p-3 rounded-lg">
              {success}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-[#e9b9bd] hover:bg-[#dda5aa] text-[#765447] font-semibold py-3 rounded-lg"
          >
            Save Health Record
          </button>
        </form>

        <section className="max-w-xl mx-auto mt-10">
          <h2 className="text-2xl font-bold text-[#765447] mb-4">
            Recently Saved Records
          </h2>

          {records.length === 0 ? (
            <p className="text-[#a47769]">
              No health records available yet.
            </p>
          ) : (
            records.map((item) => (
              <div
                key={item.id}
                className="bg-white p-5 rounded-xl shadow mb-4"
              >
                <h3 className="font-bold text-xl text-[#765447]">
                  {item.animalName}
                </h3>
                <p>Condition: {item.condition}</p>
                <p>Symptoms: {item.symptoms}</p>
                <p>Treatment: {item.treatment || "Not specified"}</p>
                <p>Date: {item.date}</p>
              </div>
            ))
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}

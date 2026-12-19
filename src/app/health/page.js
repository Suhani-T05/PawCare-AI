
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useAnimals } from "../../context/AnimalContext";

export default function Health() {
  const { animals } = useAnimals();
  const [records, setRecords] = useState([]);

  useEffect(() => {
    try {
      const savedRecords = JSON.parse(
        localStorage.getItem("pawcareHealthRecords") || "[]"
      );

      setRecords(Array.isArray(savedRecords) ? savedRecords : []);
    } catch {
      setRecords([]);
    }
  }, []);

  const healthy = animals.filter(
    (animal) => animal.health === "Healthy"
  ).length;

  const attention = animals.filter(
    (animal) => animal.health !== "Healthy"
  ).length;

  const recentRecords = [...records].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#fffaf7] p-6 md:p-8">
        <h1 className="text-4xl font-bold text-[#765447] text-center mb-4">
          Animal Health Monitoring ❤️
        </h1>

        <p className="text-center text-[#a47769] text-lg mb-10">
          Monitor health conditions and medical records.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="bg-white p-6 rounded-2xl shadow text-center">
            <h2 className="text-lg font-semibold text-[#765447]">
              Healthy Animals
            </h2>
            <p className="text-4xl text-green-600 font-bold mt-3">
              {healthy}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow text-center">
            <h2 className="text-lg font-semibold text-[#765447]">
              Health Alerts
            </h2>
            <p className="text-4xl text-red-500 font-bold mt-3">
              {attention}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow text-center">
            <h2 className="text-lg font-semibold text-[#765447]">
              Total Health Records
            </h2>
            <p className="text-4xl text-[#a47769] font-bold mt-3">
              {records.length}
            </p>
          </div>
        </div>

        <div className="text-center mt-8">
          <Link
            href="/health-records"
            className="inline-block bg-[#e9b9bd] hover:bg-[#dda5aa] text-[#765447] px-8 py-3 rounded-full font-semibold"
          >
            + Add Health Record
          </Link>
        </div>

        <section className="max-w-5xl mx-auto mt-12">
          <h2 className="text-2xl font-bold text-[#765447] mb-6">
            Recent Health Records
          </h2>

          {recentRecords.length === 0 ? (
            <p className="text-center text-[#a47769] bg-white p-6 rounded-xl">
              No health records available yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {recentRecords.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-6 rounded-2xl shadow"
                >
                  <h3 className="text-xl font-bold text-[#765447]">
                    {item.animalName}
                  </h3>

                  <p className="text-[#a47769] mt-2">
                    Condition: {item.condition}
                  </p>

                  <p className="text-[#a47769]">
                    Symptoms: {item.symptoms}
                  </p>

                  <p className="text-[#a47769]">
                    Treatment: {item.treatment || "Not specified"}
                  </p>

                  <p className="text-[#a47769]">
                    Date: {item.date}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}

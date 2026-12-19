
"use client";

import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useAnimals } from "../../context/AnimalContext";

export default function Dashboard() {
  const { animals } = useAnimals();

  const healthyAnimals = animals.filter(
    (animal) => animal.health === "Healthy"
  ).length;

  const healthAlerts = animals.filter(
    (animal) => animal.health !== "Healthy"
  ).length;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#fffaf7] p-6 md:p-8">
        <h1 className="text-4xl font-bold text-[#765447] text-center mb-4">
          Animal Dashboard 🐾
        </h1>

        <p className="text-center text-[#a47769] text-lg mb-10">
          Monitor animal activity and health in one place.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="bg-white p-8 rounded-2xl shadow text-center">
            <h2 className="text-xl font-semibold text-[#765447]">
              Total Animals
            </h2>
            <p className="text-4xl font-bold text-[#a47769] mt-4">
              {animals.length}
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow text-center">
            <h2 className="text-xl font-semibold text-[#765447]">
              Healthy Animals
            </h2>
            <p className="text-4xl font-bold text-green-600 mt-4">
              {healthyAnimals}
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow text-center">
            <h2 className="text-xl font-semibold text-[#765447]">
              Health Alerts
            </h2>
            <p className="text-4xl font-bold text-red-500 mt-4">
              {healthAlerts}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mt-10">
          <Link
            href="/add-animal"
            className="bg-[#e9b9bd] hover:bg-[#dda5aa] text-[#765447] px-8 py-3 rounded-full font-semibold"
          >
            + Add New Animal
          </Link>

          <Link
            href="/animals"
            className="bg-[#F4E2D3] hover:bg-[#ead2c1] text-[#765447] px-8 py-3 rounded-full font-semibold"
          >
            View All Animals
          </Link>
        </div>

        <div className="max-w-5xl mx-auto mt-12 bg-white p-6 rounded-2xl shadow">
          <h2 className="text-2xl font-bold text-[#765447] mb-4">
            Dashboard Summary
          </h2>

          {animals.length === 0 ? (
            <p className="text-[#a47769]">
              No animals registered yet. Add an animal to get started!
            </p>
          ) : (
            <p className="text-[#a47769]">
              You are currently monitoring {animals.length} animal(s).
              {healthAlerts > 0
                ? ` ${healthAlerts} animal(s) need attention.`
                : " All registered animals are marked healthy."}
            </p>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

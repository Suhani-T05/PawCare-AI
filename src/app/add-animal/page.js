
"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useAnimals } from "../../context/AnimalContext";

export default function AddAnimal() {
  const { addAnimal } = useAnimals();

  const [animal, setAnimal] = useState({
    name: "",
    type: "",
    age: "",
    health: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const name = animal.name.trim();

    if (!name || !animal.type || animal.age === "" || !animal.health) {
      setError("Please fill in all the required fields.");
      return;
    }

    if (!Number.isFinite(Number(animal.age)) || Number(animal.age) < 0) {
      setError("Please enter a valid age (0 or above).");
      return;
    }

    addAnimal({
      ...animal,
      name,
      age: Number(animal.age),
      id: Date.now(),
    });

    setSuccess(`${name} has been added successfully! 🐾`);

    setAnimal({
      name: "",
      type: "",
      age: "",
      health: "",
    });
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#fffaf7] p-6 md:p-8">
        <h1 className="text-4xl font-bold text-center text-[#765447] mb-3">
          Add New Animal 🐾
        </h1>

        <p className="text-center text-[#a47769] mb-8">
          Register an animal and start monitoring its care.
        </p>

        <form
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-md space-y-5"
        >
          <div>
            <label className="block font-semibold text-[#765447] mb-2">
              Animal Name
            </label>
            <input
              type="text"
              placeholder="Enter animal name"
              value={animal.name}
              onChange={(e) =>
                setAnimal({ ...animal, name: e.target.value })
              }
              className="w-full border border-[#e9d5cc] p-3 rounded-lg outline-none focus:ring-2 focus:ring-[#e9b9bd]"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-[#765447] mb-2">
              Animal Type
            </label>
            <select
              value={animal.type}
              onChange={(e) =>
                setAnimal({ ...animal, type: e.target.value })
              }
              className="w-full border border-[#e9d5cc] p-3 rounded-lg"
              required
            >
              <option value="">Select Animal Type</option>
              <option value="Dog">Dog</option>
              <option value="Cat">Cat</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-[#765447] mb-2">
              Age in Years
            </label>
            <input
              type="number"
              placeholder="Enter age"
              min="0"
              step="any"
              value={animal.age}
              onChange={(e) =>
                setAnimal({ ...animal, age: e.target.value })
              }
              className="w-full border border-[#e9d5cc] p-3 rounded-lg"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-[#765447] mb-2">
              Health Status
            </label>
            <select
              value={animal.health}
              onChange={(e) =>
                setAnimal({ ...animal, health: e.target.value })
              }
              className="w-full border border-[#e9d5cc] p-3 rounded-lg"
              required
            >
              <option value="">Select Health Status</option>
              <option value="Healthy">Healthy</option>
              <option value="Needs Attention">Needs Attention</option>
              <option value="Under Treatment">Under Treatment</option>
            </select>
          </div>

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
            Add Animal
          </button>
        </form>
      </main>

      <Footer />
    </>
  );
}


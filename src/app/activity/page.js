
"use client";

import { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useAnimals } from "../../context/AnimalContext";

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function Activity() {
  const { animals } = useAnimals();

  const [activities, setActivities] = useState([]);
  const [loaded, setLoaded] = useState(false);

  const [activity, setActivity] = useState({
    animalId: "",
    type: "",
    duration: "",
    date: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("pawcareActivities") || "[]"
      );

      setActivities(Array.isArray(saved) ? saved : []);
    } catch {
      setActivities([]);
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(
        "pawcareActivities",
        JSON.stringify(activities)
      );
    }
  }, [activities, loaded]);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const selectedAnimal = animals.find(
      (animal) => String(animal.id) === activity.animalId
    );

    if (
      !selectedAnimal ||
      !activity.type ||
      !activity.date ||
      activity.duration === ""
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (
      !Number.isFinite(Number(activity.duration)) ||
      Number(activity.duration) <= 0
    ) {
      setError("Duration must be greater than zero.");
      return;
    }

    if (activity.date > getTodayDate()) {
      setError("Please select a valid date.");
      return;
    }

    const newActivity = {
      ...activity,
      duration: Number(activity.duration),
      id: Date.now(),
      animalName: selectedAnimal.name,
    };

    setActivities((prev) => [newActivity, ...prev]);

    setActivity({
      animalId: "",
      type: "",
      duration: "",
      date: "",
    });

    setSuccess("Activity recorded successfully! 🐾");
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#fffaf7] p-6 md:p-8">
        <h1 className="text-4xl font-bold text-center text-[#765447] mb-4">
          Animal Activity Monitoring 🐾
        </h1>

        <p className="text-center text-[#a47769] mb-10">
          Track the daily activities of animals under your care.
        </p>

        {animals.length === 0 ? (
          <p className="text-center text-[#765447] bg-white p-6 rounded-xl max-w-xl mx-auto">
            Please add an animal before recording activities.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-md space-y-5"
          >
            <h2 className="text-2xl font-bold text-[#765447]">
              Record New Activity
            </h2>

            <select
              required
              value={activity.animalId}
              onChange={(e) =>
                setActivity({ ...activity, animalId: e.target.value })
              }
              className="w-full border p-3 rounded-lg"
            >
              <option value="">Select Animal</option>
              {animals.map((animal) => (
                <option key={animal.id} value={animal.id}>
                  {animal.name}
                </option>
              ))}
            </select>

            <select
              required
              value={activity.type}
              onChange={(e) =>
                setActivity({ ...activity, type: e.target.value })
              }
              className="w-full border p-3 rounded-lg"
            >
              <option value="">Select Activity</option>
              <option value="Walking">Walking</option>
              <option value="Running">Running</option>
              <option value="Eating">Eating</option>
              <option value="Sleeping">Sleeping</option>
              <option value="Playing">Playing</option>
              <option value="Resting">Resting</option>
            </select>

            <input
              required
              type="number"
              min="1"
              step="1"
              placeholder="Duration in minutes"
              value={activity.duration}
              onChange={(e) =>
                setActivity({ ...activity, duration: e.target.value })
              }
              className="w-full border p-3 rounded-lg"
            />

            <input
              required
              type="date"
              max={getTodayDate()}
              value={activity.date}
              onChange={(e) =>
                setActivity({ ...activity, date: e.target.value })
              }
              className="w-full border p-3 rounded-lg"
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
              className="w-full bg-[#e9b9bd] hover:bg-[#dda5aa] text-[#765447] py-3 rounded-lg font-semibold"
            >
              Save Activity
            </button>
          </form>
        )}

        <section className="max-w-5xl mx-auto mt-12">
          <h2 className="text-2xl font-bold text-[#765447] mb-6">
            Activity History
          </h2>

          {activities.length === 0 ? (
            <p className="text-center text-[#a47769]">
              No activities recorded yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {activities.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-6 rounded-2xl shadow-md"
                >
                  <h3 className="text-xl font-bold text-[#765447]">
                    {item.animalName}
                  </h3>

                  <p className="text-[#a47769] mt-2">
                    Activity: {item.type}
                  </p>

                  <p className="text-[#a47769]">
                    Duration: {item.duration} minutes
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

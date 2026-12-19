
"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useAnimals } from "../../context/AnimalContext";

export default function Animals() {
  const { animals, deleteAnimal, updateAnimal } = useAnimals();

  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    type: "",
    age: "",
    health: "",
  });

  const [modal, setModal] = useState(null);

  function handleEdit(animal) {
    setEditingId(animal.id);
    setEditData({
      name: animal.name,
      type: animal.type,
      age: animal.age,
      health: animal.health,
    });
  }

  function handleUpdate(e) {
    e.preventDefault();

    if (
      !editData.name.trim() ||
      !editData.type ||
      editData.age === "" ||
      !editData.health
    ) {
      setModal({
        type: "message",
        title: "Missing Details",
        message: "Please fill in all the fields.",
      });
      return;
    }

    if (
      !Number.isFinite(Number(editData.age)) ||
      Number(editData.age) < 0
    ) {
      setModal({
        type: "message",
        title: "Invalid Age",
        message: "Please enter a valid age (0 or above).",
      });
      return;
    }

    setModal({
      type: "update",
      title: "Update Animal Details?",
      message: `Do you want to save changes for ${editData.name.trim()}?`,
    });
  }

  function handleDelete(animal) {
    setModal({
      type: "delete",
      id: animal.id,
      name: animal.name,
      title: "Delete Animal?",
      message: `Are you sure you want to delete ${animal.name}?`,
    });
  }

  function handleConfirm() {
    if (modal.type === "delete") {
      deleteAnimal(modal.id);
      setModal({
        type: "message",
        title: "Animal Deleted! 🐾",
        message: `${modal.name} has been deleted successfully.`,
      });
    } else if (modal.type === "update") {
      updateAnimal(editingId, {
        ...editData,
        name: editData.name.trim(),
        age: Number(editData.age),
      });

      setEditingId(null);

      setModal({
        type: "message",
        title: "Details Updated! ❤️",
        message: "Animal details have been updated successfully.",
      });
    }
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#fffaf7] p-6 md:p-8">
        <h1 className="text-4xl font-bold text-[#765447] text-center mb-4">
          Our Animals 🐾
        </h1>

        <p className="text-center text-[#a47769] text-lg mb-10">
          Manage and monitor the animals under your care.
        </p>

        {animals.length === 0 ? (
          <p className="text-center text-[#765447] bg-white p-6 rounded-xl max-w-xl mx-auto">
            No animals added yet. Please add an animal!
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {animals.map((animal) => (
              <div
                key={animal.id}
                className="bg-white rounded-2xl shadow-md p-6"
              >
                {editingId === animal.id ? (
                  <form onSubmit={handleUpdate} className="space-y-3">
                    <input
                      type="text"
                      value={editData.name}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          name: e.target.value,
                        })
                      }
                      placeholder="Animal Name"
                      className="w-full border p-2 rounded-lg"
                      required
                    />

                    <select
                      value={editData.type}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          type: e.target.value,
                        })
                      }
                      className="w-full border p-2 rounded-lg"
                      required
                    >
                      <option value="">Select Type</option>
                      <option value="Dog">Dog</option>
                      <option value="Cat">Cat</option>
                      <option value="Other">Other</option>
                    </select>

                    <input
                      type="number"
                      min="0"
                      step="any"
                      value={editData.age}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          age: e.target.value,
                        })
                      }
                      placeholder="Age"
                      className="w-full border p-2 rounded-lg"
                      required
                    />

                    <select
                      value={editData.health}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          health: e.target.value,
                        })
                      }
                      className="w-full border p-2 rounded-lg"
                      required
                    >
                      <option value="">Select Health</option>
                      <option value="Healthy">Healthy</option>
                      <option value="Needs Attention">Needs Attention</option>
                      <option value="Under Treatment">Under Treatment</option>
                    </select>

                    <button
                      type="submit"
                      className="w-full bg-[#e9b9bd] hover:bg-[#dda5aa] text-[#765447] p-2 rounded-lg font-semibold"
                    >
                      Save Changes
                    </button>

                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="w-full bg-[#F4E2D3] text-[#765447] p-2 rounded-lg"
                    >
                      Cancel
                    </button>
                  </form>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-[#765447]">
                      {animal.name}
                    </h2>

                    <p className="mt-3 text-[#a47769]">
                      Type: {animal.type}
                    </p>
                    <p className="text-[#a47769]">
                      Age: {animal.age} years
                    </p>
                    <p className="text-[#a47769]">
                      Health: {animal.health}
                    </p>

                    <button
                      onClick={() => handleEdit(animal)}
                      className="mt-5 mr-2 bg-[#F4E2D3] hover:bg-[#ead2c1] text-[#765447] px-4 py-2 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(animal)}
                      className="mt-5 bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-[#fffaf7] w-full max-w-md rounded-2xl shadow-2xl p-7">
            <div className="text-center text-4xl mb-3">
              {modal.type === "delete"
                ? "🐾"
                : modal.type === "update"
                ? "❤️"
                : "🌸"}
            </div>

            <h2 className="text-2xl font-bold text-[#765447] text-center mb-3">
              {modal.title}
            </h2>

            <p className="text-[#a47769] text-center mb-7">
              {modal.message}
            </p>

            {modal.type === "delete" || modal.type === "update" ? (
              <div className="flex justify-center gap-3">
                <button
                  onClick={() => setModal(null)}
                  className="px-6 py-2 rounded-full bg-[#F4E2D3] text-[#765447] font-semibold hover:bg-[#ead2c1]"
                >
                  Cancel
                </button>

                <button
                  onClick={handleConfirm}
                  className="px-6 py-2 rounded-full bg-[#e9b9bd] text-[#765447] font-semibold hover:bg-[#dda5aa]"
                >
                  Yes, Confirm
                </button>
              </div>
            ) : (
              <div className="text-center">
                <button
                  onClick={() => setModal(null)}
                  className="px-8 py-2 rounded-full bg-[#e9b9bd] text-[#765447] font-semibold hover:bg-[#dda5aa]"
                >
                  Okay
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

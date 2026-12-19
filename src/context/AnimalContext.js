
"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const AnimalContext = createContext(null);

export function AnimalProvider({ children }) {
  const [animals, setAnimals] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // Load saved animals when the application starts
  useEffect(() => {
    try {
      const savedAnimals = JSON.parse(
        localStorage.getItem("pawcareAnimals") || "[]"
      );

      setAnimals(
        Array.isArray(savedAnimals) ? savedAnimals : []
      );
    } catch {
      setAnimals([]);
    }

    setLoaded(true);
  }, []);

  // Save animals whenever the list changes
  useEffect(() => {
    if (loaded) {
      localStorage.setItem(
        "pawcareAnimals",
        JSON.stringify(animals)
      );
    }
  }, [animals, loaded]);

  function addAnimal(animal) {
    setAnimals((prev) => [...prev, animal]);
  }

  function deleteAnimal(id) {
    setAnimals((prev) =>
      prev.filter((animal) => animal.id !== id)
    );
  }

  function updateAnimal(id, updatedAnimal) {
    setAnimals((prev) =>
      prev.map((animal) =>
        animal.id === id
          ? { ...animal, ...updatedAnimal }
          : animal
      )
    );
  }

  return (
    <AnimalContext.Provider
      value={{
        animals,
        addAnimal,
        deleteAnimal,
        updateAnimal,
      }}
    >
      {children}
    </AnimalContext.Provider>
  );
}

export function useAnimals() {
  return useContext(AnimalContext);
}

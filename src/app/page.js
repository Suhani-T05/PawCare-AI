
"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  function handleGetStarted() {
    alert("Welcome to PawCare AI! 🐾 Let's start caring for animals.");
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#fffaf7] p-8">
        <div className="text-center py-10">
          <h1 className="text-5xl font-bold text-[#765447] mb-4">
            PawCare AI 🐾
          </h1>

          <h2 className="text-2xl font-semibold text-[#a47769] mb-4">
            Caring for Every Paw, Every Day
          </h2>

          <p className="text-[#765447] text-lg mb-8">
            An AI-powered animal activity and health monitoring
            system designed to make animal care smarter and easier.
          </p>

          <button
            onClick={handleGetStarted}
            className="bg-[#e9b9bd] hover:bg-[#dda5aa] text-[#765447] px-8 py-3 rounded-full font-semibold"
          >
            Get Started
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-8 mt-6">
          <img
            src="/images/dog.jpg"
            alt="Dog"
            className="w-72 h-64 object-cover rounded-2xl shadow-md"
          />

          <img
            src="/images/cat.jpg"
            alt="Cat"
            className="w-72 h-64 object-cover rounded-2xl shadow-md"
          />
        </div>
      </main>

      <Footer />
    </>
  );
}


"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function AIInsights() {
  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState("");
  const [error, setError] = useState("");

  async function generateInsights() {
    setLoading(true);
    setError("");
    setInsights("");

    try {
      const records = JSON.parse(
        localStorage.getItem("pawcareHealthRecords") || "[]"
      );

      const activities = JSON.parse(
        localStorage.getItem("pawcareActivities") || "[]"
      );

      const response = await fetch("/api/ai-insights", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ records, activities }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to generate insights.");
      }

      setInsights(data.insights);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#fffaf7] p-6 md:p-10">
        <h1 className="text-4xl font-bold text-center text-[#765447] mb-4">
          PawCare AI Insights 🧠
        </h1>

        <p className="text-center text-[#a47769] mb-10">
          AI-powered animal health and activity analysis.
        </p>

        <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-md text-center">
          <div className="text-5xl mb-4">🐾</div>

          <h2 className="text-2xl font-bold text-[#765447] mb-3">
            Generate Health Insights
          </h2>

          <p className="text-[#a47769] mb-6">
            Let AI analyze your animal health and activity records.
          </p>

          <button
            onClick={generateInsights}
            disabled={loading}
            className="bg-[#e9b9bd] hover:bg-[#dda5aa] disabled:opacity-60 text-[#765447] px-8 py-3 rounded-full font-semibold"
          >
            {loading ? "Analyzing..." : "Generate AI Insights"}
          </button>
        </div>

        {error && (
          <div className="max-w-3xl mx-auto mt-8 bg-red-50 text-red-700 p-5 rounded-xl">
            {error}
          </div>
        )}

        {insights && (
          <section className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-2xl shadow-md">
            <h2 className="text-2xl font-bold text-[#765447] mb-6">
              AI Analysis ❤️
            </h2>

            <div className="text-[#765447] leading-8 space-y-4">
              <ReactMarkdown
                components={{
                  h1: ({ children }) => (
                    <h1 className="text-2xl font-bold mt-5 mb-3">
                      {children}
                    </h1>
                  ),
                  h2: ({ children }) => (
                    <h2 className="text-xl font-bold mt-5 mb-3">
                      {children}
                    </h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="text-lg font-bold mt-4 mb-2">
                      {children}
                    </h3>
                  ),
                  strong: ({ children }) => (
                    <strong className="font-bold text-[#765447]">
                      {children}
                    </strong>
                  ),
                  ul: ({ children }) => (
                    <ul className="list-disc pl-6 space-y-2">
                      {children}
                    </ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="list-decimal pl-6 space-y-2">
                      {children}
                    </ol>
                  ),
                  li: ({ children }) => (
                    <li>{children}</li>
                  ),
                  p: ({ children }) => (
                    <p className="mb-3">{children}</p>
                  ),
                }}
              >
                {insights}
              </ReactMarkdown>
            </div>
          </section>
        )}

        <p className="max-w-3xl mx-auto text-center text-sm text-[#a47769] mt-8">
          AI insights are informational only and are not veterinary diagnoses.
          Consult a veterinarian about health concerns.
        </p>
      </main>

      <Footer />
    </>
  );
}

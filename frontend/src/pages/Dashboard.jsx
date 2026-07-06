import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Dashboard() {
  const [stats, setStats] = useState({
    pdfs: 0,
    pages: 0,
    words: 0,
    reading: 0,
  });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("pdfStats"));

    if (data) {
      setStats(data);
    }
  }, []);

  return (
    <div className="flex-1 min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-10">

      <h1 className="text-5xl font-bold text-slate-800 mb-3">
        📚 AI Study Assistant
      </h1>

      <p className="text-gray-600 text-lg mb-10">
        Upload your study material and let AI generate summaries, quizzes,
        flashcards, notes, and answers instantly.
      </p>

      {/* Statistics */}

      <div className="grid md:grid-cols-4 gap-6">

        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-3xl p-8 shadow-xl hover:scale-105 transition">
          <p className="opacity-80">PDF Uploaded</p>
          <h1 className="text-5xl font-bold mt-3">{stats.pdfs}</h1>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-3xl p-8 shadow-xl hover:scale-105 transition">
          <p className="opacity-80">Total Pages</p>
          <h1 className="text-5xl font-bold mt-3">{stats.pages}</h1>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-3xl p-8 shadow-xl hover:scale-105 transition">
          <p className="opacity-80">Total Words</p>
          <h1 className="text-5xl font-bold mt-3">{stats.words}</h1>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-3xl p-8 shadow-xl hover:scale-105 transition">
          <p className="opacity-80">Reading Time</p>
          <h1 className="text-5xl font-bold mt-3">{stats.reading} min</h1>
        </div>

      </div>

      {/* Features */}

      <div className="mt-12 bg-white rounded-3xl shadow-xl p-8">

        <h2 className="text-3xl font-bold mb-6">
          🚀 Features
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-blue-100 rounded-2xl p-6 text-center font-bold text-lg hover:scale-105 transition">
            📄 AI Summary
          </div>

          <div className="bg-green-100 rounded-2xl p-6 text-center font-bold text-lg hover:scale-105 transition">
            📝 Smart Notes
          </div>

          <div className="bg-purple-100 rounded-2xl p-6 text-center font-bold text-lg hover:scale-105 transition">
            ❓ Quiz Generator
          </div>

          <div className="bg-yellow-100 rounded-2xl p-6 text-center font-bold text-lg hover:scale-105 transition">
            📚 Flashcards
          </div>

          <div className="bg-pink-100 rounded-2xl p-6 text-center font-bold text-lg hover:scale-105 transition">
            🤖 AI Chat
          </div>

          <div className="bg-cyan-100 rounded-2xl p-6 text-center font-bold text-lg hover:scale-105 transition">
            📥 Download PDF
          </div>

        </div>

      </div>

      {/* Quick Navigation */}

      <div className="mt-12 grid md:grid-cols-2 gap-6">

        <Link
          to="/upload"
          className="bg-white rounded-3xl p-8 shadow-xl text-center text-2xl font-bold hover:scale-105 transition"
        >
          📄 Upload PDF
        </Link>

        <Link
          to="/chat"
          className="bg-white rounded-3xl p-8 shadow-xl text-center text-2xl font-bold hover:scale-105 transition"
        >
          🤖 AI Chat
        </Link>

        <Link
          to="/quiz"
          className="bg-white rounded-3xl p-8 shadow-xl text-center text-2xl font-bold hover:scale-105 transition"
        >
          📝 Quiz
        </Link>

        <Link
          to="/flashcards"
          className="bg-white rounded-3xl p-8 shadow-xl text-center text-2xl font-bold hover:scale-105 transition"
        >
          📚 Flashcards
        </Link>

      </div>

    </div>
  );
}

export default Dashboard;
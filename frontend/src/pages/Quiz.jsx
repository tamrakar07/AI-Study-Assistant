import { useEffect, useState } from "react";
import axios from "axios";

function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/quiz")
      .then((res) => {
        if (res.data.success) {
          const text = res.data.quiz;

          const quizArray = text
            .split("-------------------------------------")
            .filter((q) => q.trim() !== "");

          setQuestions(quizArray);
        } else {
          setQuestions([res.data.message]);
        }
      })
      .catch(() => {
        setQuestions(["Failed to generate quiz"]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="flex-1 min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-10">

      <h1 className="text-5xl font-bold text-slate-800 mb-10">
        📝 AI Quiz
      </h1>

      {loading ? (
        <div className="bg-white rounded-3xl p-10 shadow-xl">
          <h2 className="text-2xl font-bold text-blue-600 animate-pulse">
            Generating Quiz...
          </h2>
        </div>
      ) : (
        <div className="space-y-8">

          {questions.map((q, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition"
            >
              <h2 className="text-2xl font-bold text-blue-700 mb-5">
                Question {index + 1}
              </h2>

              <pre className="whitespace-pre-wrap font-sans text-gray-700 leading-8">
                {q}
              </pre>
            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Quiz;
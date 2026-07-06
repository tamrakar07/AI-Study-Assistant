import { useEffect, useState } from "react";
import axios from "axios";

function Flashcards() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/flashcards")
      .then((res) => {
        if (res.data.success) {
          const text = res.data.flashcards;

          const flashArray = text
            .split("--------------------------------")
            .filter((card) => card.trim() !== "");

          setCards(flashArray);
        } else {
          setCards([res.data.message]);
        }
      })
      .catch(() => {
        setCards(["Failed to generate flashcards."]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="flex-1 min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-10">

      <h1 className="text-5xl font-bold mb-10 text-slate-800">
        📚 Flashcards
      </h1>

      {loading ? (
        <div className="bg-white rounded-3xl shadow-xl p-10 text-center">
          <h2 className="text-2xl font-semibold text-blue-600 animate-pulse">
            Generating Flashcards...
          </h2>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">

          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl hover:scale-105 transition duration-300"
            >
              <h2 className="text-xl font-bold text-blue-700 mb-5">
                Flashcard {index + 1}
              </h2>

              <pre className="whitespace-pre-wrap font-sans text-gray-700 leading-7">
                {card}
              </pre>
            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Flashcards;
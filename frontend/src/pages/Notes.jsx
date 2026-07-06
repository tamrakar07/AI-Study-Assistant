import { useEffect, useState } from "react";
import axios from "axios";

function Notes() {
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/notes")
      .then((res) => {
        if (res.data.success) {
          setNotes(res.data.notes);
        } else {
          setNotes(res.data.message);
        }
      })
      .catch(() => {
        setNotes("Failed to generate notes.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="flex-1 min-h-screen bg-slate-100 p-10">
      <h1 className="text-4xl font-bold mb-8">📝 Smart Notes</h1>

      <div className="bg-white rounded-2xl shadow-xl p-8">
        {loading ? (
          <h2 className="text-blue-600 text-xl font-semibold">
            Generating Notes...
          </h2>
        ) : (
          <pre className="whitespace-pre-wrap font-sans leading-8">
            {notes}
          </pre>
        )}
      </div>
    </div>
  );
}

export default Notes;
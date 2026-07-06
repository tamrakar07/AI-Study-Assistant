import { useState } from "react";
import axios from "axios";

function Chat() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const askQuestion = async () => {
    if (!question.trim()) return;

    const userMessage = {
      sender: "user",
      text: question,
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8000/chat", {
        question,
      });

      const aiMessage = {
        sender: "ai",
        text: res.data.answer,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "❌ Unable to answer right now.",
        },
      ]);
    }

    setQuestion("");
    setLoading(false);
  };

  return (
    <div className="flex-1 min-h-screen bg-slate-100 p-10">

      <h1 className="text-4xl font-bold mb-8">
        🤖 AI Chat
      </h1>

      <div className="bg-white rounded-3xl shadow-xl h-[600px] flex flex-col">

        <div className="flex-1 overflow-y-auto p-6">

          {messages.length === 0 && (
            <p className="text-gray-400 text-center mt-20">
              Ask anything about your uploaded PDF...
            </p>
          )}

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`mb-5 flex ${
                msg.sender === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-xl p-4 rounded-2xl ${
                  msg.sender === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {loading && (
            <p className="text-blue-600">
              🤖 AI is typing...
            </p>
          )}

        </div>

        <div className="border-t p-5 flex gap-4">

          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask a question..."
            className="flex-1 border rounded-xl px-4 py-3"
          />

          <button
            onClick={askQuestion}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-xl"
          >
            Send
          </button>

        </div>

      </div>

    </div>
  );
}

export default Chat;
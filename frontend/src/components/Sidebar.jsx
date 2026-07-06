import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaFileUpload,
  FaComments,
  FaBook,
  FaQuestionCircle,
  FaStickyNote,
} from "react-icons/fa";

function Sidebar() {
  const location = useLocation();

  const menu = [
    { path: "/", name: "Dashboard", icon: <FaHome /> },
    { path: "/upload", name: "Upload PDF", icon: <FaFileUpload /> },
    { path: "/chat", name: "AI Chat", icon: <FaComments /> },
    { path: "/flashcards", name: "Flashcards", icon: <FaBook /> },
    { path: "/quiz", name: "Quiz", icon: <FaQuestionCircle /> },
    { path: "/notes", name: "Notes", icon: <FaStickyNote /> },
  ];

  return (
    <div className="w-72 min-h-screen bg-slate-950 text-white flex flex-col shadow-xl">

      {/* Logo */}
      <div className="p-8 border-b border-slate-800">
        <h1 className="text-3xl font-bold text-cyan-400">
          📚 AI Study
        </h1>
        <p className="text-gray-400 mt-2 text-sm">
          Smart Learning Assistant
        </p>
      </div>

      {/* Menu */}
      <div className="flex-1 p-5">
        {menu.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-4 px-4 py-4 rounded-xl mb-3 transition-all duration-300 ${
              location.pathname === item.path
                ? "bg-cyan-500 text-white"
                : "hover:bg-slate-800 hover:text-cyan-400"
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.name}</span>
          </Link>
        ))}
      </div>

      {/* Bottom Card */}
      <div className="p-5 border-t border-slate-800">
        <div className="bg-slate-800 rounded-2xl p-5">
          <h3 className="text-cyan-400 font-bold">
            🚀 Keep Learning
          </h3>

          <p className="text-gray-400 text-sm mt-2">
            Upload PDFs, generate quizzes,
            flashcards and notes instantly.
          </p>
        </div>
      </div>

    </div>
  );
}

export default Sidebar;
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import Dashboard from "./pages/Dashboard";
import UploadPDF from "./pages/UploadPDF";
import Chat from "./pages/Chat";
import Flashcards from "./pages/Flashcards";
import Quiz from "./pages/Quiz";
import Notes from "./pages/Notes";
import Login from "./pages/Login";

function App() {
  return (
    <BrowserRouter>

      <div className="flex min-h-screen">

        <Sidebar />

        <div className="flex-1 flex flex-col">

          <div className="flex-1">

            <Routes>

              <Route path="/" element={<Dashboard />} />

              <Route path="/upload" element={<UploadPDF />} />

              <Route path="/chat" element={<Chat />} />

              <Route path="/flashcards" element={<Flashcards />} />

              <Route path="/quiz" element={<Quiz />} />

              <Route path="/notes" element={<Notes />} />

              <Route path="/login" element={<Login />} />

            </Routes>

          </div>

          <Footer />

        </div>

      </div>

    </BrowserRouter>
  );
}

export default App;
import { useRef, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";

function UploadPDF() {
  const fileInputRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const [fileName, setFileName] = useState("");
  const [pages, setPages] = useState(0);
  const [words, setWords] = useState(0);
  const [readingTime, setReadingTime] = useState(0);

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
    setSummary("");
    setFileName("");
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append("file", selectedFile);

    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/upload",
        formData
      );

      setSummary(res.data.summary);
      setFileName(res.data.filename);
      setPages(res.data.pages);
      setWords(res.data.words);
      setReadingTime(res.data.reading_time);

      // Dashboard Stats
      localStorage.setItem(
        "pdfStats",
        JSON.stringify({
          pdfs: 1,
          pages: res.data.pages,
          words: res.data.words,
          reading: res.data.reading_time,
        })
      );
    } catch (err) {
      console.log(err);
      alert("Upload Failed");
    }

    setLoading(false);
  };

  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(22);
    doc.text("AI Study Summary", 20, 20);

    doc.setFontSize(12);
    doc.text(`Filename: ${fileName}`, 20, 40);
    doc.text(`Pages: ${pages}`, 20, 50);
    doc.text(`Words: ${words}`, 20, 60);
    doc.text(`Reading Time: ${readingTime} min`, 20, 70);

    doc.setFontSize(16);
    doc.text("Summary", 20, 90);

    doc.setFontSize(11);

    const lines = doc.splitTextToSize(summary, 170);
    doc.text(lines, 20, 100);

    doc.save("AI_Study_Summary.pdf");
  };

  return (
    <div className="flex-1 min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-10">

      <h1 className="text-5xl font-extrabold mb-8 text-slate-800">
        📄 Upload Your PDF
      </h1>

      <div className="bg-white rounded-3xl shadow-2xl p-10">

        <button
          onClick={handleButtonClick}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold"
        >
          Choose PDF
        </button>

        <input
          hidden
          type="file"
          accept=".pdf"
          ref={fileInputRef}
          onChange={handleFileChange}
        />

        {selectedFile && (
          <div className="mt-6">

            <p className="text-green-600 font-medium">
              ✅ {selectedFile.name}
            </p>

            <button
              onClick={handleUpload}
              className="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold"
            >
              🚀 Upload & Summarize
            </button>

          </div>
        )}

        {loading && (
          <div className="mt-8 bg-blue-100 text-blue-700 rounded-xl p-4 animate-pulse">
            🤖 AI is analyzing your PDF...
          </div>
        )}

        {fileName && (
          <div className="mt-10">

            <h2 className="text-2xl font-bold mb-6">
              📊 PDF Information
            </h2>

            <div className="grid md:grid-cols-4 gap-6">

              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-6 text-white shadow-lg">
                <p>Filename</p>
                <h2 className="font-bold mt-2 break-words">
                  {fileName}
                </h2>
              </div>

              <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-6 text-white shadow-lg">
                <p>Pages</p>
                <h2 className="text-4xl font-bold mt-2">
                  {pages}
                </h2>
              </div>

              <div className="bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl p-6 text-white shadow-lg">
                <p>Words</p>
                <h2 className="text-4xl font-bold mt-2">
                  {words}
                </h2>
              </div>

              <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-lg">
                <p>Reading Time</p>
                <h2 className="text-4xl font-bold mt-2">
                  {readingTime} min
                </h2>
              </div>

            </div>

          </div>
        )}

        {summary && (
          <button
            onClick={downloadPDF}
            className="mt-8 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold"
          >
            📥 Download Summary PDF
          </button>
        )}

        {summary && (
          <div className="mt-10 bg-white rounded-2xl shadow-xl border">

            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-t-2xl px-6 py-4">

              <h2 className="text-2xl text-white font-bold">
                ✨ AI Study Summary
              </h2>

            </div>

            <div className="p-8">

              <pre className="whitespace-pre-wrap font-sans leading-8 text-gray-700">
                {summary}
              </pre>

            </div>

          </div>
        )}

      </div>

    </div>
  );
}

export default UploadPDF;
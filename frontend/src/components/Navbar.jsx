import { FaBell, FaUserCircle } from "react-icons/fa";

function Navbar() {
  return (
    <div className="w-full h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8">

      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          AI Study Assistant
        </h2>
      </div>

      <div className="flex items-center gap-5">

        <input
          type="text"
          placeholder="Search..."
          className="w-72 px-4 py-2 rounded-lg border border-gray-300 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <FaBell
          size={22}
          className="text-gray-500 cursor-pointer hover:text-blue-600 transition"
        />

        <FaUserCircle
          size={34}
          className="text-gray-600 cursor-pointer hover:text-blue-600 transition"
        />

      </div>

    </div>
  );
}

export default Navbar;
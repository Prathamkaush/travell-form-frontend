import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import TravelForm from "./pages/TravelForm";
import TravelList from "./pages/TravelList";

function App() {
  return (
    <Router>
      <div>

     {/* TOP HEADER */}
        <header className="bg-blue-600 text-white py-4 shadow">
          <h1 className="text-center text-2xl font-bold tracking-wide">
            Kamal Enterprise
          </h1>
        </header>
        {/* NAVBAR */}
        <nav className="bg-white shadow mb-6">
          <div className="max-w-4xl mx-auto px-4 py-3 flex justify-between">

            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg font-medium ${
                  isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              Add Travel Entry
            </NavLink>

            <NavLink
              to="/list"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg font-medium ${
                  isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              View Travel List
            </NavLink>

          </div>
        </nav>

        <Routes>
          <Route path="/" element={<TravelForm />} />
          <Route path="/list" element={<TravelList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

import { useEffect, useState } from "react";
import axios from "axios";
import Loader from "../components/Loader";

function TravelList() {
  const [logs, setLogs] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [loading, setLoading] = useState(true);

  const [searchFrom, setSearchFrom] = useState("");
  const [searchTo, setSearchTo] = useState("");

  const [dateFilter, setDateFilter] = useState("all");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");

  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    axios
      .get("https://travel-form-daag.onrender.com/travel")
      .then((res) => {
        setLogs(res.data);
        setFiltered(res.data);

        // Calculate total
        const sum = res.data.reduce((acc, curr) => {
          const amt = Number(curr.amount);
          return acc + (isNaN(amt) ? 0 : amt);
        }, 0);
        setTotalAmount(sum);
      })
      .finally(() => setLoading(false));
  }, []);

  const applyDateFilter = (data) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    switch (dateFilter) {
      case "today":
        return data.filter(
          (log) =>
            new Date(log.date).toLocaleDateString() === today.toLocaleDateString()
        );

      case "yesterday":
        const y = new Date(today);
        y.setDate(today.getDate() - 1);
        return data.filter(
          (log) =>
            new Date(log.date).toLocaleDateString() === y.toLocaleDateString()
        );

      case "last7":
        const last7 = new Date(today);
        last7.setDate(today.getDate() - 7);
        return data.filter((log) => new Date(log.date) >= last7);

      case "month":
        const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
        return data.filter((log) => new Date(log.date) >= firstDay);

      case "custom":
        return data.filter((log) => {
          const d = new Date(log.date);
          return (
            (!customStart || d >= new Date(customStart)) &&
            (!customEnd || d <= new Date(customEnd))
          );
        });

      default:
        return data;
    }
  };

  useEffect(() => {
    let data = logs;

    if (searchFrom.trim()) {
      data = data.filter((log) =>
        log.fromLocation.toLowerCase().includes(searchFrom.toLowerCase())
      );
    }

    if (searchTo.trim()) {
      data = data.filter((log) =>
        log.toLocation.toLowerCase().includes(searchTo.toLowerCase())
      );
    }

    data = applyDateFilter(data);

    setFiltered(data);
  }, [searchFrom, searchTo, dateFilter, customStart, customEnd, logs]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    await axios.delete(`https://travel-form-daag.onrender.com/travel/${id}`);

    const updated = logs.filter((log) => log._id !== id);
    setLogs(updated);
    setFiltered(updated);
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6">

      {/* BEAUTIFUL HEADER */}
      <div className="mb-6 bg-gradient-to-r from-blue-600 to-blue-500 text-white p-5 rounded-xl shadow">
        <h2 className="text-2xl sm:text-3xl font-bold">Travel Logs</h2>
        <p className="text-lg mt-1">
          Total Amount Spent: <span className="font-bold">₹{totalAmount}</span>
        </p>
      </div>

      {/* FILTERS */}
      <div className="space-y-4 mb-6">

        {/* Text inputs */}
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            placeholder="Filter by From Location"
            onChange={(e) => setSearchFrom(e.target.value)}
            className="border px-3 py-2 rounded w-full"
          />
          <input
            type="text"
            placeholder="Filter by Destination"
            onChange={(e) => setSearchTo(e.target.value)}
            className="border px-3 py-2 rounded w-full"
          />
        </div>

        {/* Dropdown */}
        <select
          className="border px-3 py-2 rounded w-full"
          onChange={(e) => setDateFilter(e.target.value)}
        >
          <option value="all">All Dates</option>
          <option value="today">Today</option>
          <option value="yesterday">Yesterday</option>
          <option value="last7">Last 7 Days</option>
          <option value="month">This Month</option>
          <option value="custom">Custom Range</option>
        </select>

        {dateFilter === "custom" && (
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="date"
              onChange={(e) => setCustomStart(e.target.value)}
              className="border px-3 py-2 rounded w-full"
            />
            <input
              type="date"
              onChange={(e) => setCustomEnd(e.target.value)}
              className="border px-3 py-2 rounded w-full"
            />
          </div>
        )}
      </div>

      {/* IF NO DATA FOUND */}
      {filtered.length === 0 && (
        <div className="text-center py-16 bg-white rounded-xl shadow">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4076/4076505.png"
            alt="No data"
            className="w-24 mx-auto mb-4 opacity-80"
          />
          <h3 className="text-xl font-semibold text-gray-700">No Records Found</h3>
          <p className="text-gray-500 mt-1 text-sm">
            Try adjusting your filters above.
          </p>
        </div>
      )}

      {/* LIST OF CARDS */}
      {filtered.map((log) => (
        <div
          key={log._id}
          className="border rounded-lg shadow p-4 sm:p-6 mb-6 bg-white"
        >
          <h4 className="text-xl font-semibold mb-2">
  {log.fromLocation} → {log.toLocation}
</h4>

<p className="text-gray-600 mb-1">
  <strong>Date:</strong> {new Date(log.date).toLocaleDateString()}
</p>

<p className="text-gray-600 mb-1">
  <strong>Site Visited:</strong> {log.siteVisited}
</p>

<p className="text-lg font-medium mb-4">
  <strong>Amount:</strong> ₹{log.amount}
</p>


          <img
            src={`https://travel-form-daag.onrender.com${log.slipImageUrl}`}
            alt="Slip"
            className="w-full max-w-xs rounded border mb-4"
          />

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`https://travel-form-daag.onrender.com${log.slipImageUrl}`}
              download
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-center"
            >
              Download Slip
            </a>

            <button
              onClick={() => handleDelete(log._id)}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TravelList;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function TravelForm() {
  const navigate = useNavigate();

  const [fromLocation, setFromLocation] = useState("");
  const [toLocation, setToLocation] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [slipImage, setSlipImage] = useState(null);

const [siteVisited, setSiteVisited] = useState("");


  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(false);  // <-- NEW

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true); // <-- Start Loader

    const formData = new FormData();
    formData.append("fromLocation", fromLocation);
    formData.append("toLocation", toLocation);
    formData.append("amount", Number(amount));
    formData.append("date", date);
    formData.append("slipImage", slipImage);
    formData.append("siteVisited", siteVisited);


    await axios.post("https://travel-form-daag.onrender.com/travel/add", formData);

    setLoading(false);  
    setShowPopup(true);

    // REDIRECT
    setTimeout(() => {
      setShowPopup(false);
      navigate("/list");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-6 sm:p-8 w-full max-w-lg">

        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
          Add Travel Entry
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* FROM */}
          <div>
            <label className="block mb-1 font-medium">From Location</label>
            <input
              type="text"
              required
              onChange={(e) => setFromLocation(e.target.value)}
              className="w-full border px-3 py-3 rounded focus:ring-2 focus:ring-blue-500"
              placeholder="Starting point"
            />
          </div>

          {/* TO */}
          <div>
            <label className="block mb-1 font-medium">Destination</label>
            <input
              type="text"
              required
              onChange={(e) => setToLocation(e.target.value)}
              className="w-full border px-3 py-3 rounded focus:ring-2 focus:ring-blue-500"
              placeholder="Destination"
            />
          </div>
{/*Site visited*/}

{/* SITE VISITED */}
<div>
  <label className="block mb-1 font-medium">Site Visited</label>
  <input
    type="text"
    required
    onChange={(e) => setSiteVisited(e.target.value)}
    className="w-full border px-3 py-3 rounded focus:ring-2 focus:ring-blue-500"
    placeholder="Example: Red Fort, Gateway of India"
  />
</div>

          {/* AMOUNT */}
          <div>
            <label className="block mb-1 font-medium">Amount</label>
            <input
              type="number"
              required
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border px-3 py-3 rounded focus:ring-2 focus:ring-blue-500"
              placeholder="Enter amount"
            />
          </div>

          {/* DATE */}
          <div>
            <label className="block mb-1 font-medium">Travel Date</label>
            <input
              type="date"
              required
              onChange={(e) => setDate(e.target.value)}
              className="w-full border px-3 py-3 rounded focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* FILE */}
          <div>
            <label className="block mb-1 font-medium">Upload Slip Image</label>
            <input
              type="file"
              required
              onChange={(e) => setSlipImage(e.target.files[0])}
              className="w-full border rounded px-3 py-2 bg-gray-50"
            />
          </div>

          {/* SUBMIT */}
          {loading ? (
            <div className="flex justify-center py-3">
              <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-500 border-t-transparent"></div>
            </div>
          ) : (
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold text-lg transition"
            >
              Submit Entry
            </button>
          )}

        </form>

        {/* SUCCESS POPUP */}
        {showPopup && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/40">
            <div className="bg-white px-8 py-6 rounded-lg shadow-xl text-center animate-fadeIn">
              <h3 className="text-xl font-bold text-green-600">
                Entry Added Successfully!
              </h3>
              <p className="text-gray-600 mt-2">Redirecting to list...</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default TravelForm;

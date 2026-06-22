import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const SavedPage = () => {
  const [savedItems, setSavedItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("saved");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get("http://localhost:3000/api/food/saved", {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      })
      .then((res) => {
        setSavedItems(res.data.savedItems || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch saved items", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-zinc-900 flex items-center justify-center">
      <div className="relative w-full max-w-[390px] h-screen flex flex-col bg-zinc-950">

        {/* Top bar */}
        <div className="flex items-center gap-3 px-4 pt-10 pb-4 border-b border-zinc-800">
          <h1 className="text-white font-semibold text-base flex-1 text-center">
            🔖 Saved Items
          </h1>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-scroll pb-20" style={{ scrollbarWidth: "none" }}>

          {/* Loading */}
          {loading && (
            <div className="flex items-center justify-center h-40">
              <p className="text-zinc-500 text-sm">Loading...</p>
            </div>
          )}

          {/* Empty state */}
          {!loading && savedItems.length === 0 && (
            <div className="flex flex-col items-center justify-center h-64 gap-3">
              <span className="text-5xl">🔖</span>
              <p className="text-zinc-400 text-sm">No saved items yet</p>
              <button
                onClick={() => navigate("/")}
                className="text-red-500 text-sm"
              >
                Browse food →
              </button>
            </div>
          )}

          {/* Grid */}
          {!loading && savedItems.length > 0 && (
            <div className="grid grid-cols-3 gap-0.5 p-0.5">
              {savedItems.map((item) => (
                <Link
                  key={item._id}
                  to={`/food-partner/${item.food?.foodPartner?.id || item.food?.foodPartner}`}
                  className="aspect-square bg-zinc-800 relative overflow-hidden"
                >
                  <video
                    src={item.food?.video}
                    className="w-full h-full object-cover"
                    muted
                    preload="metadata"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/30 flex flex-col justify-end p-1.5">
                    <p className="text-white text-xs font-medium line-clamp-1">
                      {item.food?.name}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Navigation Bar */}
        <div className="absolute bottom-0 left-0 right-0 z-30 bg-black/80 backdrop-blur-md border-t border-white/10">
          <div className="flex items-center justify-around px-6 py-3 pb-5">

            {/* Home */}
            <button
              onClick={() => {
                setActiveTab("home");
                navigate("/");
              }}
              className="flex flex-col items-center gap-1"
            >
              <div className={`w-6 h-6 flex items-center justify-center transition ${activeTab === "home" ? "text-white" : "text-zinc-500"}`}>
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                  <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
                </svg>
              </div>
              <span className={`text-xs transition ${activeTab === "home" ? "text-white" : "text-zinc-500"}`}>
                home
              </span>
              {activeTab === "home" && (
                <div className="w-1 h-1 rounded-full bg-red-500" />
              )}
            </button>

            {/* Saved */}
            <button
              onClick={() => {
                setActiveTab("saved");
                navigate("/saved");
              }}
              className="flex flex-col items-center gap-1"
            >
              <div className={`w-6 h-6 flex items-center justify-center transition ${activeTab === "saved" ? "text-white" : "text-zinc-500"}`}>
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                  <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z" />
                </svg>
              </div>
              <span className={`text-xs transition ${activeTab === "saved" ? "text-white" : "text-zinc-500"}`}>
                saved
              </span>
              {activeTab === "saved" && (
                <div className="w-1 h-1 rounded-full bg-red-500" />
              )}
            </button>

          </div>
        </div>

      </div>
    </div>
  );
};

export default SavedPage;
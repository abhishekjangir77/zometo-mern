import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("home");
  const [likedItems, setLikedItems] = useState([]);
  const [savedItems, setSavedItems] = useState([]);
  const videoRefs = useRef(new Map());
  const containerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/food/get-items", { withCredentials: true })
      .then((res) => setVideos(res.data.foodItems || []))
      .catch((err) => {
        console.error("Failed to fetch food items", err);
        setError(err.response?.status);
      });
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios
      .get("http://localhost:3000/api/food/liked", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const ids = res.data.likedItems.map((item) => item.food);
        setLikedItems(ids);
      })
      .catch((err) => console.error("liked fetch error", err));

    axios
      .get("http://localhost:3000/api/food/saved", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const ids = res.data.savedItems.map((item) => item.food);
        setSavedItems(ids);
      })
      .catch((err) => console.error("saved fetch error", err));
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.7 }
    );

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => observer.disconnect();
  }, [videos]);

  const setVideoRef = (id) => (el) => {
    if (!el) {
      videoRefs.current.delete(id);
      return;
    }
    videoRefs.current.set(id, el);
  };

  const handleLike = async (item) => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.post(
        "http://localhost:3000/api/food/like",
        { foodId: item._id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.status === 201) {
        setLikedItems((prev) => [...prev, item._id]);
        setVideos((prev) =>
          prev.map((v) =>
            v._id === item._id ? { ...v, likeCount: (v.likeCount || 0) + 1 } : v
          )
        );
      } else {
        setLikedItems((prev) => prev.filter((id) => id !== item._id));
        setVideos((prev) =>
          prev.map((v) =>
            v._id === item._id ? { ...v, likeCount: (v.likeCount || 0) - 1 } : v
          )
        );
      }
    } catch (err) {
      console.error("Like error", err);
    }
  };

  const handleSave = async (item) => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.post(
        "http://localhost:3000/api/food/save",
        { foodId: item._id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.status === 201) {
        setSavedItems((prev) => [...prev, item._id]);
      } else {
        setSavedItems((prev) => prev.filter((id) => id !== item._id));
      }
    } catch (err) {
      console.error("Save error", err);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-900 flex items-center justify-center">
      <div className="relative w-full max-w-[390px] h-screen flex flex-col bg-black overflow-hidden rounded-2xl">

        <div
          ref={containerRef}
          className="flex-1 overflow-y-scroll snap-y snap-mandatory"
          style={{ scrollbarWidth: "none" }}
        >
          {videos.length === 0 ? (
            <div className="h-screen flex flex-col items-center justify-center bg-zinc-950 gap-3">
              <span className="text-4xl">🔥</span>
              <p className="text-zinc-400 text-sm">
                {error === 401
                  ? "Please login first"
                  : error === 404
                  ? "Route not found"
                  : "Loading feed..."}
              </p>
            </div>
          ) : (
            videos.map((item) => (
              <section
                key={item._id}
                role="listitem"
                className="h-screen w-full snap-start snap-always relative bg-black overflow-hidden"
              >
                {/* Video */}
                <video
                  ref={setVideoRef(item._id)}
                  src={item.video}
                  className="absolute inset-0 w-full h-full object-cover"
                  muted
                  playsInline
                  loop
                  preload="metadata"
                />

                {/* Gradient overlay */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30 z-10 pointer-events-none"
                  aria-hidden="true"
                />

                {/* Top bar */}
                <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 pt-10 pb-3 z-20">
                  <span className="text-white font-bold text-base tracking-tight">
                    🔥 Zometo
                  </span>
                  <button className="text-white text-xs bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/20">
                    Browse all
                  </button>
                </div>

                {/* Right side actions — z-[999] highest */}
                <div className="absolute right-3 bottom-44 flex flex-col items-center gap-5 z-[999]">

                  {/* Like */}
                  <button
                    onClick={() => handleLike(item)}
                    className="flex flex-col items-center gap-1"
                  >
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/20 active:scale-90 transition">
                      <span className="text-lg">
                        {likedItems.includes(item._id) ? "❤️" : "🤍"}
                      </span>
                    </div>
                    <span className="text-white text-xs">{item.likeCount || 0}</span>
                  </button>

                  {/* Share */}
                  <button className="flex flex-col items-center gap-1">
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/20 active:scale-90 transition">
                      <span className="text-lg">📤</span>
                    </div>
                    <span className="text-white text-xs">Share</span>
                  </button>

                  {/* Save */}
                  <button
                    onClick={() => handleSave(item)}
                    className="flex flex-col items-center gap-1"
                  >
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/20 active:scale-90 transition">
                      <span className="text-lg">
                        {savedItems.includes(item._id) ? "🔖" : "🏷️"}
                      </span>
                    </div>
                    <span className="text-white text-xs">Save</span>
                  </button>

                </div>

                {/* Bottom content — pointer-events-none except Link and h2/p */}
                <div className="absolute bottom-0 left-0 right-0 z-20 px-4 pb-20 pt-20 pointer-events-none">
                  <h2 className="text-white font-semibold text-lg mb-1 leading-tight">
                    {item.name}
                  </h2>
                  <p
                    className="text-white/75 text-sm leading-snug mb-4 line-clamp-2"
                    title={item.description}
                  >
                    {item.description}
                  </p>
                  {/* Link pe pointer-events-auto — click hoga */}
                  <Link
                    to={`/food-partner/${item.foodPartner?.id || item.foodPartner}`}
                    className="pointer-events-auto block w-full py-3 rounded-2xl bg-red-500 active:scale-95 text-white font-medium text-sm text-center transition-all shadow-lg shadow-red-500/30"
                  >
                    Visit store →
                  </Link>
                </div>

              </section>
            ))
          )}
        </div>

        {/* Bottom Navigation Bar */}
        <div className="absolute bottom-0 left-0 right-0 z-30 bg-black/80 backdrop-blur-md border-t border-white/10">
          <div className="flex items-center justify-around px-6 py-2 pb-4">

            {/* Home */}
            <button
              onClick={() => { setActiveTab("home"); navigate("/"); }}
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
              {activeTab === "home" && <div className="w-1 h-1 rounded-full bg-red-500" />}
            </button>

            {/* Saved */}
            <button
              onClick={() => { setActiveTab("saved"); navigate("/saved"); }}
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
              {activeTab === "saved" && <div className="w-1 h-1 rounded-full bg-red-500" />}
            </button>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Home;
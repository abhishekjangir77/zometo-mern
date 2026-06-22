import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const FoodPartnerProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [partner, setPartner] = useState(null);
  const [foodItems, setFoodItems] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    // Fetch food partner profile
    axios
      .get(`http://localhost:3000/api/food-partner/${id}`)
      .then((res) => {
        
        setPartner(res.data.foodPartner);
      })
      .catch((err) => console.error("Failed to fetch partner", err));
   
    // Fetch food items of this partner
    axios
      .get(`http://localhost:3000/api/food/get-items?partnerId=${id}`)
      .then((res) => {
        
        setFoodItems(res.data.foodItems || []);
      })
      .catch((err) => console.error("Failed to fetch food items", err));
  }, [id]);

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="w-full max-w-[390px] min-h-screen bg-zinc-950 flex flex-col">
        {/* Top bar */}
        <div className="flex items-center gap-3 px-4 pt-10 pb-3">
          <button
            onClick={() => navigate(-1)}
            className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-white text-sm"
          >
            ←
          </button>
          <h1 className="text-white font-semibold text-base">Store Profile</h1>
        </div>

        {/* Profile Header */}
        <div className="mx-4 mb-4 rounded-2xl bg-zinc-800 p-4">
          {/* Avatar + Info */}
          <div className="flex items-center gap-4 mb-4">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-full bg-zinc-600 overflow-hidden flex-shrink-0 border-2 border-red-500">
              {partner?.avatar ? (
                <img
                  src={partner.avatar}
                  alt={partner.restaurantName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-3xl">
                  🏪
                </div>
              )}
            </div>

            {/* Name + Info */}
            <div className="flex flex-col gap-2">
              <span className="text-white font-semibold text-sm bg-zinc-700 px-3 py-1.5 rounded-lg">
                🍽️ {partner?.restaurantName || "Restaurant"}
              </span>
              <span className="text-white/70 text-xs bg-zinc-700 px-3 py-1.5 rounded-lg">
                👤 {partner?.name || "Owner Name"}
              </span>
              <span className="text-white/70 text-xs bg-zinc-700 px-3 py-1.5 rounded-lg">
                📞 {partner?.phone || "Phone"}
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-zinc-700 mb-4" />

          {/* Stats */}
          <div className="flex justify-around">
            <div className="flex flex-col items-center gap-1">
              <span className="text-zinc-400 text-xs">total meals</span>
              <span className="text-white font-bold text-xl">
                {foodItems.length || 0}
              </span>
            </div>
            <div className="w-px bg-zinc-700" />
            <div className="flex flex-col items-center gap-1">
              <span className="text-zinc-400 text-xs">customer serve</span>
              <span className="text-white font-bold text-xl">
                {partner?.customersServed || "15K"}
              </span>
            </div>
          </div>
        </div>

        {/* Video Grid */}
        <div className="flex-1 px-4 pb-6">
          {foodItems.length === 0 ? (
            <div className="flex items-center justify-center h-40">
              <p className="text-zinc-500 text-sm">No items yet</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-0.5">
              {foodItems.map((item) => (
                <button
                  key={item._id}
                  onClick={() => setSelectedVideo(item)}
                  className="aspect-square bg-zinc-800 relative overflow-hidden"
                >
                  <video
                    src={item.video}
                    className="w-full h-full object-cover"
                    muted
                    preload="metadata"
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition">
                    <span className="text-white text-xs font-medium">▶</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Video Modal */}
        {selectedVideo && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center px-4">
            <div className="w-full max-w-[390px] bg-zinc-900 rounded-2xl overflow-hidden">
              {/* Modal header */}
              <div className="flex items-center justify-between px-4 py-3">
                <h3 className="text-white font-medium text-sm">
                  {selectedVideo.name}
                </h3>
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="text-zinc-400 text-xl leading-none"
                >
                  ✕
                </button>
              </div>

              {/* Video */}
              <video
                src={selectedVideo.video}
                className="w-full aspect-video object-cover"
                controls
                autoPlay
                playsInline
              />

              {/* Description */}
              <div className="px-4 py-3">
                <p className="text-zinc-400 text-sm">
                  {selectedVideo.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodPartnerProfile;

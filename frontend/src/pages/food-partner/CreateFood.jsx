import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const CreateFood = () => {
  const navigate = useNavigate();
  const videoRef = useRef(null);

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const token = localStorage.getItem("fpToken"); 

      const formData = new FormData();
      formData.append("name", e.target.name.value);
      formData.append("description", e.target.description.value);
      formData.append("video", e.target.video.files[0]);

      const res = await axios.post("http://localhost:3000/api/food", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      navigate("/");
    } catch (err) {
      console.error("Failed to create food", err);
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="w-full max-w-[390px] min-h-screen bg-zinc-950 flex flex-col">
        {/* Top bar */}
        <div className="flex items-center gap-3 px-4 pt-10 pb-4">
          <button
            onClick={() => navigate(-1)}
            className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-white text-sm"
          >
            ←
          </button>
          <h1 className="text-white font-semibold text-base">Add Food Item</h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 px-4 pb-10"
        >
          {/* Video Upload */}
          <div>
            <label className="text-xs text-zinc-400 mb-2 block">
              Food Video
            </label>
            <label className="cursor-pointer block">
              <div className="w-full aspect-video rounded-2xl bg-zinc-800 border border-zinc-700 overflow-hidden flex items-center justify-center">
                {preview ? (
                  <video
                    src={preview}
                    className="w-full h-full object-cover"
                    muted
                    loop
                    autoPlay
                    playsInline
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-zinc-500">
                    <span className="text-4xl">🎥</span>
                    <span className="text-sm">Tap to upload video</span>
                    <span className="text-xs">MP4, MOV supported</span>
                  </div>
                )}
              </div>
              <input
                type="file"
                name="video"
                accept="video/*"
                required
                onChange={handleVideoChange}
                className="hidden"
                ref={videoRef}
              />
            </label>
            {preview && (
              <button
                type="button"
                onClick={() => {
                  setPreview(null);
                  videoRef.current.value = "";
                }}
                className="text-xs text-red-400 mt-2"
              >
                Remove video
              </button>
            )}
          </div>

          {/* Food Name */}
          <div>
            <label className="text-xs text-zinc-400 mb-1.5 block">
              Food Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="e.g. Butter Chicken"
              required
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-zinc-700 bg-zinc-800 text-white placeholder-zinc-500 outline-none focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700 transition"
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-xs text-zinc-400 mb-1.5 block">
              Description
            </label>
            <textarea
              name="description"
              placeholder="Describe your food item..."
              required
              rows={3}
              className="w-full px-3 py-2.5 text-sm rounded-xl border border-zinc-700 bg-zinc-800 text-white placeholder-zinc-500 outline-none focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700 transition resize-none"
            />
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-3 py-2.5">
              <p className="text-red-400 text-xs">{error}</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-2xl bg-red-500 hover:bg-red-600 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium text-sm transition-all mt-2"
          >
            {loading ? "Uploading..." : "Add Food Item 🍽️"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateFood;

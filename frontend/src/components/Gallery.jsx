import React, { useEffect, useState } from "react";
const large = "/large(lit).svg";
const small = "/small(lit).svg";

const defaultGalleryImages = [
  { id: "g-1", url: "/Gallery/DSC_0245.webp", orientation: "landscape" },
  { id: "g-2", url: "/Gallery/DSC_0335.webp", orientation: "landscape" },
  { id: "g-3", url: "/Gallery/DSC_0368.webp", orientation: "landscape" },
  { id: "g-4", url: "/Gallery/DSC_2176.webp", orientation: "landscape" },
  { id: "g-5", url: "/Gallery/DSC_2177.webp", orientation: "landscape" },
  { id: "g-6", url: "/Gallery/IMG_4601 (1).webp", orientation: "landscape" },
  { id: "g-7", url: "/Gallery/Copy of IMG_5117.webp", orientation: "landscape" },
  { id: "g-8", url: "/Gallery/IMG_5155 (1).webp", orientation: "landscape" },
  { id: "g-9", url: "/Gallery/IMG_8014.webp", orientation: "landscape" },
  { id: "g-10", url: "/Gallery/IMG_8041.webp", orientation: "landscape" },
  { id: "g-11", url: "/Gallery/DSC_0005.webp", orientation: "portrait" },
  { id: "g-12", url: "/Gallery/IMG_4595.webp", orientation: "portrait" },
  { id: "g-13", url: "/Gallery/IMG_20251109_164650547.webp", orientation: "portrait" },
];

const Gallery = () => {
  const [images, setImages] = useState(defaultGalleryImages);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:4000";
    const API_URL = `${backendUrl}/api/gallery`;
    const fetchImages = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) return;
        const data = await response.json();
        const galleryList = Array.isArray(data) ? data : data.data || [];
        if (galleryList.length > 0) {
          const formattedData = galleryList.slice().reverse().map((item) => ({
            id: item._id,
            url: item.imageUrl,
            orientation: "landscape",
          }));
          setImages(formattedData);
        }
      } catch {
        // Keep defaultGalleryImages when backend is offline
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  return (
    <div className="py-[1rem] relative kode-mono">
      <img src={large} className="hidden md:block w-full" alt="" />
      <img src={small} className="md:hidden w-full" alt="" />

      <div className="absolute top-[10vw] sm:top-[7vw] left-[1rem] md:top-[2rem] w-[90%] md:left-[1.7rem] lg:top-[2.5rem] lg:left-[2.3rem]">
        <div className="text-end w-full">
          <h1 className="text-[5vw] sm:text-[2rem] md:text-[1.5rem] xl:text-[2.5rem] pr-[2rem] md:pr-[0rem] text-[#CAB5FF] ">
            Gallery
          </h1>
        </div>

        {/* --- Loading state --- */}
        {loading && (
          <div className="flex justify-center items-center h-40">
            <p className="text-white text-lg">Loading images...</p>
          </div>
        )}

        {/* Render gallery when ready */}
        {!loading && (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-max content-start gap-5 w-full xl:mx-[1rem] overflow-y-scroll h-[98vw] rounded-[7vw] sm:h-[41rem] sm:rounded-[5rem] md:mt-[0.5rem] md:h-[14.5rem] md:rounded-[1.2rem] lg:h-[20.5rem] lg:rounded-[1.5rem] xl:h-[26rem] xl:rounded-[2rem] 2xl:h-[32.5rem] lg:mt-[1rem] scroll-hide mt-[2vw] pb-4"
          >
            {images.map((item) => (
              <div
                key={item.id}
                className="relative aspect-[3/2] w-full bg-black/50 border border-white/10 rounded-3xl overflow-hidden group"
              >
                {item.url ? (
                  <>
                    {item.orientation === "portrait" && (
                      <img
                        src={item.url}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover scale-110 blur-md opacity-45"
                      />
                    )}
                    <img
                      src={item.url}
                      alt={`Gallery ${item.id}`}
                      className={`absolute inset-0 w-full h-full transition-transform ease-in-out duration-500 group-hover:scale-105 ${
                        item.orientation === "portrait"
                          ? "object-contain"
                          : "object-cover object-center"
                      }`}
                    />
                  </>
                ) : (
                  <span className="text-gray-500">Placeholder</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;

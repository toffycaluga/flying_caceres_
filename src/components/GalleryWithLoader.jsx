import { useState, useEffect } from "react";


export default function GalleryWithLoader({ images, loadingText }) {
    const [loadedCount, setLoadedCount] = useState(0);

    const handleImageEvent = () => {
        setLoadedCount((prev) => prev + 1);
    };

    const allLoaded = images.length > 0 && loadedCount >= images.length;

    return (
        <div className="relative">
            {!allLoaded && (
                <div className="absolute inset-0 flex justify-center items-center bg-black/80 z-10">
                    <span className="text-white text-xl animate-pulse">{loadingText}...</span>
                </div>
            )}

            <div className="pswp-gallery grid grid-cols-2 md:grid-cols-5 gap-4 pt-40 px-20" id="gallery">
                {images.map((img, index) => (
                    <a
                        key={index}
                        href={img.url}
                        data-pswp-width="1200"
                        data-pswp-height="800"
                        target="_blank"
                    >
                        <img
                            src={img.url}
                            alt=""
                            onLoad={handleImageEvent}
                            onError={handleImageEvent}
                            className="w-full aspect-[8/7] object-cover rounded shadow hover:opacity-80 transition"
                        />
                    </a>
                ))}
            </div>
        </div>
    );
}

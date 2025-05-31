import { useState, useEffect } from "react";

export default function GalleryWithLoader({ images, loadingText }) {
    const [loadedCount, setLoadedCount] = useState(0);
    const [showLoader, setShowLoader] = useState(true);

    // Contador de carga
    const handleImageEvent = () => {
        setLoadedCount((prev) => prev + 1);
    };

    // Forzar onLoad en imágenes cacheadas
    useEffect(() => {
        images.forEach((img) => {
            const tempImg = new Image();
            tempImg.src = img.url;
            if (tempImg.complete) {
                handleImageEvent();
            } else {
                tempImg.onload = handleImageEvent;
                tempImg.onerror = handleImageEvent;
            }
        });
    }, [images]);

    // Oculta el loader una vez cargadas todas las imágenes
    useEffect(() => {
        if (images.length > 0 && loadedCount >= images.length) {
            const timeout = setTimeout(() => {
                setShowLoader(false);
            }, 300); // Espera un poco para suavizar la transición
            return () => clearTimeout(timeout);
        }
    }, [loadedCount, images.length]);

    return (
        <div className="relative">
            {showLoader && (
                <div className="absolute inset-0 flex justify-center items-center bg-black/80 z-10 transition-opacity duration-500">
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
                            className="w-full aspect-[8/7] object-cover rounded shadow hover:opacity-80 transition"
                            loading="lazy"
                        />
                    </a>
                ))}
            </div>
        </div>
    );
}

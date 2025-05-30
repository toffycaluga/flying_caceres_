// src/components/InitPhotoSwipe.jsx
import { useEffect } from "react";
import PhotoSwipeLightbox from "photoswipe/lightbox";
import "photoswipe/style.css";

export default function InitPhotoSwipe() {
  useEffect(() => {
    const galleryItems = document.querySelectorAll("#gallery a");
    let loadedCount = 0;

    galleryItems.forEach((a) => {
      const img = a.querySelector("img");
      const preImg = new Image();
      preImg.src = img.src;

      preImg.onload = () => {
        a.setAttribute("data-pswp-width", preImg.naturalWidth);
        a.setAttribute("data-pswp-height", preImg.naturalHeight);

        loadedCount++;
        if (loadedCount === galleryItems.length) {
          const lightbox = new PhotoSwipeLightbox({
            gallery: "#gallery",
            children: "a",
            pswpModule: () => import("photoswipe"),
          });
          lightbox.init();
        }
      };
    });
  }, []);

  return null;
}

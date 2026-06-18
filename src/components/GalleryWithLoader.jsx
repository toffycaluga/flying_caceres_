export default function GalleryWithLoader({ images }) {
    return (
        <div className="relative">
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
                            alt="The Flying Marlon Crew gallery image"
                            className="w-full aspect-[8/7] object-cover rounded shadow hover:opacity-80 transition"
                            loading="lazy"
                        />
                    </a>
                ))}
            </div>
        </div>
    );
}

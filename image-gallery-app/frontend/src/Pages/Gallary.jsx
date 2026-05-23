import React, { useEffect, useState } from "react";

function Gallery() {
  const [images, setImages] = useState([]);

 useEffect(() => {
   fetch("http://localhost:3001/images")
     .then((res) => res.json())
     .then((data) => setImages(data));
 }, []);


  return (
    <div className="gallery-page">
      <h2>Gallery</h2>

      <div className="gallery-grid">
        {images.map((img) => (
          <div key={img.id} className="card">
            <img src={img.imageUrl} alt={img.name} />
            <p>{img.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;

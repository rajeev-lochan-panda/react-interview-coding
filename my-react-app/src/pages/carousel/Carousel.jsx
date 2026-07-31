import React, { useEffect, useState } from "react";

const images = [
  "https://picsum.photos/id/1015/600/300",
  "https://picsum.photos/id/1016/600/300",
  "https://picsum.photos/id/1018/600/300",
  "https://picsum.photos/id/1019/600/300",
];

function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pause, setPause] = useState(false);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (pause) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => clearInterval(interval);
  }, [pause]);

  return (
    <div
      style={{
        width: "600px",
        margin: "20px auto",
        textAlign: "center",
      }}
      onMouseEnter={() => setPause(true)}
      onMouseLeave={() => setPause(false)}
    >
      <img src={images[currentIndex]} alt="carousel" width="600" height="300" />

      <div style={{ marginTop: "10px" }}>
        <button onClick={prevSlide}>Previous</button>

        <span style={{ margin: "0 20px" }}>
          {currentIndex + 1} / {images.length}
        </span>

        <button onClick={nextSlide}>Next</button>
      </div>
    </div>
  );
}

export default Carousel;

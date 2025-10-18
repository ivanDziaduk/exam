import Header from "./components/Header";
import Contacts from "./components/Contacts";
import React, { useState } from "react";
import './Slider.css';

import slide1 from "./assets/big_378723.jpeg";
import slide2 from "./assets/slide2.jpg";
import slide3 from "./assets/slide3.jpg";
import slide4 from "./assets/M_height.webp";

function Main() {
  const slides = [slide1, slide2, slide3, slide4];
  const [currentIndex, setCurrentIndex] = useState(0);

  
  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <>
      <Header />
      <div className="slider">
        <div className="slider-image-container">
          <img
            src={slides[currentIndex]}
            alt={`Слайд ${currentIndex + 1}`}
            className="slider-image"
          />
        </div>

        <div className="slider-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`slider-dot ${index === currentIndex ? "active" : ""}`}
              aria-label={`Перейти к слайду ${index + 1}`}
            />
          ))}
        </div>
      </div>
      <Contacts />
    </>
  );
}

export default Main;
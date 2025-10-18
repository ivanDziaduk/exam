import React, { useState } from "react";
import Header from "./Header";
import "./Reserve.css";

function Reserve() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <>
        <Header />
        <div className="auth-container">
          <h2>Вы забронировали столик</h2>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="auth-container">
        <h2>Забронировать столик</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name">Имя:</label>
            <input type="text" id="name" name="name" required />
          </div>

          <div>
            <label htmlFor="phone">Номер телефона:</label>
            <input type="tel" id="phone" name="phone" required />
          </div>

          <div>
            <label htmlFor="date">Дата:</label>
            <input type="date" id="date" name="date" required />
          </div>

          <div>
            <label htmlFor="time">Время:</label>
            <input type="time" id="time" name="time" required />
          </div>

          <div>
            <label htmlFor="guests">Количество гостей:</label>
            <input
              type="number"
              id="guests"
              name="guests"
              min="1"
              max="20"
              required
            />
          </div>

          <button type="submit">Забронировать</button>
        </form>
      </div>
    </>
  );
}

export default Reserve;

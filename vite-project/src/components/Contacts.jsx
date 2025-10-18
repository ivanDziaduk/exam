import React, { useState } from "react";
import Header from "./Header";
import mapImage from "../assets/optimized.webp";
import "./Contacts.css";

function Contacts() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <>
      <div className="auth-container">
        <section>
          <h2>График работы</h2>
          <p>пн, вт, ср, чт, пт: 8:00 - 19:00</p>
          <p>сб, вс: 8:00 - 16:00</p>
          <h2>Адрес</h2>
          <p>г. Калуга ул. Автозаводская, 15</p>
          <p>тел: 8-956-123-00-05</p>
          <p>email: KofeiKnigi@mail.ru</p>
        </section>

        <section>
          <h2>Обратная связь</h2>
          {isSubmitted ? (
            <p>Спасибо! Ваше сообщение отправлено.</p>
          ) : (
            <form onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name">Имя:</label>
                <input type="text" id="name" name="name" required />
              </div>
              <div>
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" required />
              </div>
              <div>
                <label htmlFor="message">Сообщение:</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                ></textarea>
              </div>
              <button type="submit">Отправить</button>
            </form>
          )}
        </section>

        <section>
          <h2>Наше расположение</h2>
          <img src={mapImage} alt="Карта с расположением кофейни" />
        </section>
      </div>
    </>
  );
}

export default Contacts;

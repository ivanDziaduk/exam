import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";
import profile from "../assets/profile.jpg";

function Header() {
  return (
    <div className="header">
      <div className="logo-description">
        <img src={profile} alt="логотип" className="header-logo" />
            <div className="text-content">
            <a className="header-logo" href="/">Кофейня “Кофе и Книги”</a>
            <p>Уютное место для любителей кофе и книг.</p>
            </div>
      </div>
            <Link className="header-link" to="/">Главная</Link>
            <Link  className="header-link"  to="/menu">Меню</Link>
            <Link  className="header-link"  to="/reserve">Забронировать столик</Link>
            <Link  className="header-link" to="/blogstate">Мероприятия</Link>
           <Link  className="header-link"  to="/contacts">Контакты</Link>
    </div>
  );
}

export default Header;

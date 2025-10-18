import React, { useState, useEffect } from "react";
import Header from "./Header";
import "./Menu.css";

function Menu() {

  const [formData, setFormData] = useState({
    section: "",
    title: "",
    description: ""
  });
  const [imageFile, setImageFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);


  const fetchMenuData = async () => {
    setLoading(true);
    try {
      const [menuRes, categoriesRes] = await Promise.all([
        fetch("/api/menu"),
        fetch("/menu/categories")
      ]);

      if (menuRes.ok && categoriesRes.ok) {
        const menu = await menuRes.json();
        const cats = await categoriesRes.json();
        setMenuItems(menu);
        setCategories(["all", ...cats]); 
      }
    } catch (err) {
      console.error("Ошибка загрузки данных меню:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenuData();
  }, []);


  const handleTextChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage("");

    const formPayload = new FormData();
    formPayload.append("section", formData.section);
    formPayload.append("title", formData.title);
    formPayload.append("description", formData.description);
    if (imageFile) formPayload.append("image", imageFile);

    try {
      const response = await fetch("/addmenu", {
        method: "POST",
        body: formPayload
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitMessage("Блюдо успешно добавлено!");
        setFormData({ section: "", title: "", description: "" });
        setImageFile(null);
        document.getElementById("image").value = "";

        fetchMenuData();
      } else {
        setSubmitMessage(data.message || "Ошибка при добавлении");
      }
    } catch (err) {
      console.error(err);
      setSubmitMessage("Не удалось подключиться к серверу");
    } finally {
      setIsSubmitting(false);
    }
  };


  const filteredItems = selectedCategory === "all"
    ? menuItems
    : menuItems.filter(item => item.section === selectedCategory);

  return (
    <>
      <Header />
      <div className="auth-container">
        <h2>Меню кофейни</h2>


        <div className="category-filter">
          <label htmlFor="category-select">Категория: </label>
          <select
            id="category-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "all" ? "Все категории" : cat}
              </option>
            ))}
          </select>
        </div>


        {loading ? (
          <p>Загрузка меню...</p>
        ) : filteredItems.length > 0 ? (
          <div className="menu-grid">
            {filteredItems.map((item) => (
              <div key={item._id} className="menu-item">
                <img
                  src={item.image}
                  alt={item.title}
                  onError={(e) => {
                    e.target.src = "/images/placeholder.jpg";
                  }}
                />
                <h3>{item.title}</h3>
                <p className="section">{item.section}</p>
                <p className="description">{item.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <p>Нет блюд в выбранной категории</p>
        )}

        <hr style={{ margin: "2rem 0" }} />


        <h2>Добавить блюдо в меню</h2>
        {submitMessage && <p className="submit-message">{submitMessage}</p>}
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="section">Категория:</label>
            <select
              id="section"
              name="section"
              value={formData.section}
              onChange={handleTextChange}
              required
            >
              <option value="">Выберите...</option>
              {categories
                .filter(cat => cat !== "all")
                .map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
            </select>
          </div>

          <div>
            <label htmlFor="title">Название:</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleTextChange}
              required
            />
          </div>

          <div>
            <label htmlFor="description">Описание:</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleTextChange}
              required
              rows="3"
            ></textarea>
          </div>

          <div>
            <label htmlFor="image">Изображение:</label>
            <input
              type="file"
              id="image"
              name="image"
              accept="image/*"
              onChange={handleImageChange}
              required
            />
          </div>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Отправка..." : "Добавить"}
          </button>
        </form>
      </div>
    </>
  );
}

export default Menu;
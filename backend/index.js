import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import { mkdirSync } from "fs";

import Blog from "./models/Blog.js";
import Menu from "./models/Menu.js";

const app = express();
const PORT = 5000;
const DB_URL = "mongodb://localhost:27017/coffee-shop";

app.use(express.json());
app.use(cors());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "uploads"));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = path.basename(file.originalname, ext);
    cb(null, `${name}-${Date.now()}${ext}`);
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Только изображения разрешены!"), false);
  }
};

const upload = multer({ storage, fileFilter });

try {
  mkdirSync(path.join(__dirname, "uploads"), { recursive: true });
} catch (e) {}

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.post("/addblog", async (req, res) => {
  const { title, description } = req.body;
  if (!title || !description) {
    return res.status(400).json({ message: "Введите данные корректно" });
  }
  try {
    const newBlog = new Blog({ title, description });
    await newBlog.save();
    return res.status(201).json(newBlog);
  } catch (e) {
    return res.status(500).json({ message: "Ошибка сервера при добавлении блога" });
  }
});

app.get("/bloglist", async (req, res) => {
  try {
    const blog = await Blog.find();
    res.status(200).json(blog);
  } catch (e) {
    res.status(500).json({ message: "Ошибка при получении записей блога" });
  }
});

app.post("/addmenu", upload.single("image"), async (req, res) => {
  try {
    const { section, title, description } = req.body;
    const file = req.file;

    if (!section || !title || !description || !file) {
      return res.status(400).json({ message: "Все поля обязательны, включая изображение" });
    }

    const newItem = new Menu({
      section,
      title,
      description,
      image: `/uploads/${file.filename}`
    });

    await newItem.save();
    res.status(201).json(newItem);
  } catch (err) {
    if (err.message === "Только изображения разрешены!") {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: "Ошибка сервера при добавлении блюда" });
  }
});

app.get("/menu/categories", async (req, res) => {
  try {
    const categories = await Menu.distinct("section");
    const defaultCategories = ["Кофе", "Чай", "Выпечка", "Десерты", "Завтраки"];
    const allCategories = [...new Set([...categories, ...defaultCategories])];
    res.status(200).json(allCategories);
  } catch (error) {
    res.status(500).json({ message: "Ошибка при получении категорий" });
  }
});

app.get("/api/menu", async (req, res) => {
  try {
    const items = await Menu.find();
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Ошибка при получении меню" });
  }
});

async function startApp() {
  try {
    await mongoose.connect(DB_URL);
    app.listen(PORT, () => console.log(`server is running on port ${PORT}`));
  } catch (e) {
    console.log(e);
  }
}

startApp();
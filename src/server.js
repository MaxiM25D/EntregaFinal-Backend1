import express from "express";
import { initMongoDB } from "./config/connection.js";
import productRouter from "./routes/api/product-router.js";
import userRouter from "./routes/api/user-router.js";
import cartRouter from "./routes/api/cart-router.js";
import viewsRouter from "./routes/views-router.js";
import handlebars from "express-handlebars";
import { engine } from "express-handlebars";
import path from "path";

const app = express();

// 🔹 HANDLEBARS
app.engine("handlebars", handlebars.engine());
app.set("view engine", "handlebars");
app.set("views", "./src/views");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 🔹 ARCHIVOS ESTÁTICOS
app.use(express.static(path.join(process.cwd(), "src/public")));

// 🔹 RUTAS API
app.use("/api/products", productRouter);
app.use("/api/users", userRouter);
app.use("/api/carts", cartRouter);

// 🔹 RUTAS VISTAS
app.use("/", viewsRouter);


initMongoDB()
  .then(() => console.log("Base de datos conectada"))
  .catch((err) => console.log(err));

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server ok, puerto ${PORT}`);
});

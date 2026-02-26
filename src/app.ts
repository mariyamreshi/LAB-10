import express from "express";
import path from "path";
import session from "express-session";

import { requireLogin } from "./middleware/requireLogin";

import {
  getLogin,
  postLogin,
  postLogout
} from "./controllers/authController";

import {
  getTodos,
  postAddTodo,
  postDeleteTodo
} from "./controllers/todoController";

const app = express();
const PORT = 3000;


/** Step 1: Middleware */

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(process.cwd(), "public")));

app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "views"));


/** Step 2: Session */

app.use(
  session({
    secret: "replace-with-a-strong-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 1000
    }
  })
);



app.get("/", getLogin);

app.post("/login", postLogin);

app.get("/todos", requireLogin, getTodos);

app.post("/add", requireLogin, postAddTodo);

app.post("/delete", requireLogin, postDeleteTodo);

app.post("/logout", requireLogin, postLogout);



app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
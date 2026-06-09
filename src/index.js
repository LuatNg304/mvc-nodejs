const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const methodOverride = require("method-override");
const { engine } = require("express-handlebars");
const ejs = require("ejs");

const indexRouter = require("./routes/index");
const quizRouter = require("./routes/quiz");
const questionRouter = require("./routes/question");

const app = express();

dotenv.config();
/* Middleware */
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(methodOverride("_method"));

app.use(express.static(path.join(__dirname, "public")));

/* Register EJS */
app.engine("ejs", ejs.renderFile);
 
/* Register Handlebars */
app.engine(
  "hbs",
  engine({
    extname: ".hbs",
    defaultLayout: "main",
    layoutsDir: path.join(__dirname, "views/layouts"),
    partialsDir: path.join(__dirname, "views/partials"),
  })
);

/* Views */
app.set("views", path.join(__dirname, "views"));

/* Default engine */
app.set("view engine", "ejs");

/* Routes */
app.use("/", indexRouter);
app.use("/quiz", quizRouter);
app.use("/questions", questionRouter);

/* Server */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
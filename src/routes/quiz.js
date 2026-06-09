const express = require("express");
const router = express.Router();

const api = require("../config/axios");
//GET Quiz List
router.get("/", async (req, res) => {
  try {
    const response = await api.get("/quizzes");

    res.render("quiz/list", {
      quizzes: response.data
    });
  } catch (error) {
    console.error(error);
    res.send("Load quiz failed");
  }
});

//GET Create Form
router.get("/create", (req, res) => {
  res.render("quiz/create");
});

//GET Create Form
router.get("/create", (req, res) => {
  res.render("quiz/create");
});

//POST Create Quiz
router.post("/create", async (req, res) => {
  try {
    await api.post("/quizzes", {
      title: req.body.title,
      description: req.body.description,
      questions: []
    });

    res.redirect("/quiz");
  } catch (error) {
    console.error(error);
    res.send("Create quiz failed");
  }
});

//GET Quiz Details
router.get("/:id", async (req, res) => {
  try {
    const response = await api.get(`/quizzes/${req.params.id}`);

    res.render("quiz/details", {
      quiz: response.data
    });
  } catch (error) {
    console.error(error);
    res.send("Quiz not found");
  }
});

//GET Edit Form
router.get("/:id/edit", async (req, res) => {
  try {
    const response = await api.get(`/quizzes/${req.params.id}`);

    res.render("quiz/edit", {
      quiz: response.data
    });
  } catch (error) {
    console.error(error);
    res.send("Quiz not found");
  }
});

//PUT Update Quiz
router.put("/:id", async (req, res) => {
  try {
    await api.put(`/quizzes/${req.params.id}`, {
      title: req.body.title,
      description: req.body.description,
      questions: req.body.questions || []
    });

    res.redirect("/quiz");
  } catch (error) {
    console.error(error);
    res.send("Update quiz failed");
  }
});

//DELETE Quiz
router.delete("/:id", async (req, res) => {
  try {
    await api.delete(`/quizzes/${req.params.id}`);

    res.redirect("/quiz");
  } catch (error) {
    console.error(error);
    res.send("Delete quiz failed");
  }
});
module.exports = router;
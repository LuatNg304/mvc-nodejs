const express = require("express");
const router = express.Router();

const api = require("../config/axios");
//GET Question List
router.get("/", async (req, res) => {
  try {
    const response = await api.get("/questions");

    res.render("questions/list", {
      questions: response.data
    });
  } catch (error) {
    console.error(error);
    res.send("Load question failed");
  }
});

//GET Create Form
router.get("/create", (req, res) => {
  res.render("questions/create", { error: null, values: {} });
});

//POST Create Question
router.post("/create", async (req, res) => {
  try {
    const text = req.body.text;
    const options = req.body.options
      .split(",")
      .map(item => item.trim())
      .filter(item => item !== "");
    const correctAnswerIndex = Number(req.body.correctAnswerIndex);
    const keywords = req.body.keywords
      ? req.body.keywords.split(",").map(item => item.trim())
      : ["nodejs", "javascript"];

    // Validation
    if (options.length !== 4) {
      return res.render("questions/create", {
        error: "Exactly 4 options are required!",
        values: req.body
      });
    }

    if (correctAnswerIndex < 0 || correctAnswerIndex > 3) {
      return res.render("questions/create", {
        error: "Correct answer index must be between 0 and 3!",
        values: req.body
      });
    }

    await api.post("/questions", {
      text,
      options,
      keywords,
      correctAnswerIndex
    });

    res.redirect("/questions");
  } catch (error) {
    console.error(error);
    res.send("Create question failed");
  }
});

//GET Question Details
router.get("/:id", async (req, res) => {
  try {
    const response = await api.get(`/questions/${req.params.id}`);

    res.render("questions/details", {
      question: response.data
    });
  } catch (error) {
    console.error(error);
    res.send("Question not found");
  }
});

//GET Edit Form
router.get("/:id/edit", async (req, res) => {
  try {
    const response = await api.get(`/questions/${req.params.id}`);

    res.render("questions/edit", {
      question: response.data
    });
  } catch (error) {
    console.error(error);
    res.send("Question not found");
  }
});

// PUT Update Question
router.put("/:id", async (req, res) => {
  try {
    const text = req.body.text;

    // SỬA LỖI TẠI ĐÂY: Kiểm tra nếu là mảng thì dùng luôn, nếu là chuỗi thì mới .split(",")
    const options = Array.isArray(req.body.options)
      ? req.body.options.map(item => item.trim()).filter(item => item !== "")
      : (req.body.options || "")
          .split(",")
          .map(item => item.trim())
          .filter(item => item !== "");

    const correctAnswerIndex = Number(req.body.correctAnswerIndex);

    // Kiểm tra tương tự cho keywords để tránh lỗi tương tự
    const keywords = Array.isArray(req.body.keywords)
      ? req.body.keywords.map(item => item.trim()).filter(item => item !== "")
      : req.body.keywords
        ? req.body.keywords.split(",").map(item => item.trim()).filter(item => item !== "")
        : ["nodejs", "javascript"];

    // Tạo object dữ liệu dự phòng để truyền ngược lại giao diện nếu có lỗi xảy ra
    const questionFallback = {
      _id: req.params.id,
      text,
      options, 
      keywords,
      correctAnswerIndex
    };

    // Validation các điều kiện logic giống hệt bên route Create
    if (!text || text.trim() === "") {
      return res.render("questions/edit", {
        error: "Question text is required.",
        question: questionFallback
      });
    }

    if (options.length !== 4) {
      return res.render("questions/edit", {
        error: `Exactly 4 options are required. You provided ${options.length}.`,
        question: questionFallback
      });
    }

    if (correctAnswerIndex < 0 || correctAnswerIndex > 3) {
      return res.render("questions/edit", {
        error: "Correct answer index must be between 0 and 3!",
        question: questionFallback
      });
    }

    // Gửi dữ liệu đã chuẩn hóa lên API backend để cập nhật vào Database
    await api.put(`/questions/${req.params.id}`, {
      text,
      options,
      keywords,
      correctAnswerIndex
    });

    // Thành công thì chuyển hướng về trang danh sách câu hỏi
    res.redirect("/questions");

  } catch (error) {
    console.error(error);
    
    // Khối catch xử lý lỗi hệ thống hoặc lỗi từ API trả về
    res.render("questions/edit", {
      error: "Update question failed: " + (error.response?.data?.message || error.message),
      question: {
        _id: req.params.id,
        text: req.body.text,
        options: Array.isArray(req.body.options) ? req.body.options : (req.body.options || "").split(",").map(item => item.trim()),
        keywords: Array.isArray(req.body.keywords) ? req.body.keywords : (req.body.keywords ? req.body.keywords.split(",") : []),
        correctAnswerIndex: Number(req.body.correctAnswerIndex)
      }
    });
  }
});

//DELETE Question
router.delete("/:id", async (req, res) => {
  try {
    await api.delete(`/questions/${req.params.id}`);

    res.redirect("/questions");
  } catch (error) {
    console.error(error);
    res.send("Delete question failed");
  }
});
module.exports = router;
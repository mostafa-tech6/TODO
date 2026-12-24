const express = require("express");
let router = express.Router();
let { createTodo } = require("../Controllers/todo.controller");
router.post("/", createTodo);

module.exports = router;

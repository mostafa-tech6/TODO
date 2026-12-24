const todoModel = require("../models/todo.model");
const createTodo = async (req, res) => {
    try {
        const newTodo = { ...req.body };
        const savedTodo = await todoModel.create(newTodo);
        res.status(201).json({ message: "success", data: savedTodo });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
module.exports = {
    createTodo,
};

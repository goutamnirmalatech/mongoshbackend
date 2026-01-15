const Todo = require("../models/Todo");

exports.createTodo = async (req, res) => {
  try {
    const data = await Todo.create(req.body);
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTodos = async (req, res) => {
  const todos = await Todo.find().sort({ createdAt: -1 });
  res.json(todos);
};

exports.updateTodo = async (req, res) => {
  const updated = await Todo.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
};

exports.completeTodo = async (req, res) => {
  const completed = await Todo.findByIdAndUpdate(
    req.params.id,
    { status: "completed", completedAt: new Date() },
    { new: true }
  );
  res.json(completed);
};

exports.deleteTodo = async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Todo Deleted" });
};

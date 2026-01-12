import Todo from "../model/todo.model.js";

const createTodo = async (req, res) => {
  const todo = new Todo({
    text: req.body.text,
    completed: req.body.completed,
    user: req.user._id,
  });

  try {
    const newTodo = await todo.save();
    res.status(201).json({ message: "Todo created successfully", newTodo });
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: "Error creating todo" });
  }
};

const getTodo = async (req, res) => {
  try {
    const fetchTodo = await Todo.find();
    res
      .status(201)
      .json({ message: "Todos fetched successfully...", fetchTodo });
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: "Todo fetching error" });
  }
};

const updateTodo = async (req, res) => {
  try {
    const todoUpdate = await Todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.status(200).json({ message: "Successfully updated Todo", todoUpdate });
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: "Error updating todos" });
  }
};

const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: "TOdo deleted successfully" });
    }
    return res.status(201).json({ message: "Todo deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(401).json({ message: "Error Deleting Todo ", error });
  }
};

export { createTodo, getTodo, updateTodo, deleteTodo };

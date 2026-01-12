import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Navigate } from "react-router-dom";

const Home = () => {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [newTodo, setNewTodo] = useState("");
  useEffect(() => {
    const fetchTodo = async () => {
      try {
        const response = await axios.get("http://localhost:3000/todo/fetch");

        setTodos(response.data.fetchTodo);
      } catch (error) {
        setError("Failed to fetch todos", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTodo();
  }, []);

  const createTodo = async () => {
    if (!newTodo) return;
    try {
      const response = await axios.post(
        "http://localhost:3000/todo/create",
        {
          text: newTodo,
          completed: false,
        },
        { withCredentials: true }
      );

      setTodos([...todos, response.data.newTodo]);
      setNewTodo("");
    } catch (error) {
      setError("Failed to create todo", error);
    }
  };

  const todoStatus = async (id) => {
    const todo = todos.find((t) => t._id === id);

    try {
      const response = await axios.put(
        `http://localhost:3000/todo/update/${id}`,
        {
          ...todo,
          completed: !todo.completed,
        },
        {
          withCredentials: true,
        }
      );

      setTodos(todos.map((t) => (t._id === id ? response.data.todoUpdate : t)));
    } catch (error) {
      setError("Failed to show todo status", error);
    }
  };

  const todoDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/todo/delete/${id}`, {
        withCredentials: true,
      });
      setTodos(todos.filter((t) => t._id !== id));
    } catch (error) {
      setError("Failed to delete todo", error);
    }
  };

  const logout = async () => {
    try {
      await axios.get("http://localhost:3000/user/logout");
      toast.success("Successfully logging out User");
      <Navigate to={"/login"} />;
      localStorage.removeItem("jwt");
    } catch (error) {
      toast.error("Error logging out user", error);
    }
  };

  const remainTodos = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="bg-gray-100 max-w-lg lg:max-w-xl rounded-lg shadow-lg mx-8 sm:mx-auto">
      <h1 className="text-2xl font-semibold text-center">Todo APP</h1>
      <div className="mb-4 flex">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          className="flex-grow p-2 border rounded-l-md focus:outline-none"
        />
        <button
          onClick={createTodo}
          className="bg-blue-500  hover:bg-blue-800 rounded-r-md text-white py-2 px-4 duration-300"
        >
          Add
        </button>
      </div>

      {loading ? (
        <div>
          <span>Loading...</span>
        </div>
      ) : error ? (
        <div>{error}</div>
      ) : (
        ""
      )}

      <ul className="space-y-2">
        {todos.map((todo) => (
          <li
            key={todo._id}
            className="flex items-center justify-between p-3 bg-gray-100 rounded-md"
          >
            <div className="flex items-center">
              <input
                type="checkbox"
                className="mr-2"
                onChange={() => todoStatus(todo._id)}
                checked={todo.completed}
              />
              <span
                className={`${
                  todo.completed
                    ? "line-through text-gray-500 font-semibold"
                    : ""
                }`}
              >
                {todo.text}
              </span>
            </div>
            <button
              onClick={() => todoDelete(todo._id)}
              className="text-red-500 hover:bg-red-700 duration-300"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-center text-sm text-gray-700">
        {remainTodos} todo remaining
      </p>
      <button
        onClick={() => logout()}
        className="mt-6 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-800 duration-300 mx-auto block"
      >
        Logout
      </button>
    </div>
  );
};

export default Home;

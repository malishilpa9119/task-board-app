import { useEffect, useState } from "react";

import {
  getTasks,
  addTask,
  toggleTask,
  deleteTask,
} from "./services/api";

import TaskForm from "./components/TaskForm";
import ProgressBar from "./components/ProgressBar";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");

  const [priority, setPriority] =
    useState("Medium");

  const [filter, setFilter] =
    useState("All");

  const fetchTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTaskHandler = async () => {
    if (!title) return;

    await addTask({
      title,
      priority,
    });

    setTitle("");

    fetchTasks();
  };

  const toggleTaskHandler = async (id) => {
    await toggleTask(id);
    fetchTasks();
  };

  const deleteTaskHandler = async (id) => {
    await deleteTask(id);
    fetchTasks();
  };

  const completed =
    tasks.filter((t) => t.completed).length;

  const progress = tasks.length
    ? (completed / tasks.length) * 100
    : 0;

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Completed")
      return task.completed;

    if (filter === "Pending")
      return !task.completed;

    return true;
  });

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-lg p-6">

        <h1 className="text-4xl font-bold mb-6 text-center">
          Task Board
        </h1>

        <TaskForm
          title={title}
          setTitle={setTitle}
          priority={priority}
          setPriority={setPriority}
          addTaskHandler={addTaskHandler}
        />

        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setFilter("All")}
            className={`px-4 py-2 rounded-lg ${
              filter === "All"
                ? "bg-black text-white"
                : "bg-gray-200"
            }`}
          >
            All
          </button>

          <button
            onClick={() => setFilter("Completed")}
            className={`px-4 py-2 rounded-lg ${
              filter === "Completed"
                ? "bg-black text-white"
                : "bg-gray-200"
            }`}
          >
            Completed
          </button>

          <button
            onClick={() => setFilter("Pending")}
            className={`px-4 py-2 rounded-lg ${
              filter === "Pending"
                ? "bg-black text-white"
                : "bg-gray-200"
            }`}
          >
            Pending
          </button>
        </div>

        <ProgressBar progress={progress} />

        <TaskList
          tasks={filteredTasks}
          toggleTaskHandler={
            toggleTaskHandler
          }
          deleteTaskHandler={
            deleteTaskHandler
          }
        />

      </div>
    </div>
  );
}

export default App;
function TaskItem({ task, toggleTaskHandler, deleteTaskHandler }) {
  return (
    <div className="flex items-center justify-between bg-gray-50 border rounded-xl p-4">
      <div className="flex items-center gap-3">

        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTaskHandler(task.id)}
          className="w-5 h-5"
        />

        <div>
          <p
            className={`font-medium ${
              task.completed
                ? "line-through text-gray-400"
                : "text-black"
            }`}
          >
            {task.title}
          </p>

          <span
            className={`text-xs px-2 py-1 rounded-full ${
              task.priority === "High"
                ? "bg-red-100 text-red-600"
                : task.priority === "Medium"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            {task.priority}
          </span>
        </div>
      </div>

      <button
        onClick={() => deleteTaskHandler(task.id)}
        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
      >
        Delete
      </button>
    </div>
  );
}

export default TaskItem;
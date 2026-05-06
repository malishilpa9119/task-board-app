function TaskForm({
  title,
  setTitle,
  priority,
  setPriority,
  addTaskHandler,
}) {
  return (
    <div className="flex gap-3 mb-6">
      <input
        type="text"
        placeholder="Enter task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-black"
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="border border-gray-300 rounded-lg px-3 py-2"
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <button
        onClick={addTaskHandler}
        className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800"
      >
        Add
      </button>
    </div>
  );
}

export default TaskForm;
import TaskItem from "./TaskItem";

function TaskList({
  tasks,
  toggleTaskHandler,
  deleteTaskHandler,
}) {
  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleTaskHandler={toggleTaskHandler}
          deleteTaskHandler={deleteTaskHandler}
        />
      ))}
    </div>
  );
}

export default TaskList;
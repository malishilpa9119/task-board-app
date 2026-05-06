from fastapi import APIRouter
from models import Task

router = APIRouter()

tasks = []

@router.get("/tasks")
def get_tasks():
    return tasks


@router.post("/tasks")
def add_task(task: Task):

    new_task = {
        "id": len(tasks) + 1,
        "title": task.title,
        "priority": task.priority,
        "completed": False
    }

    tasks.append(new_task)

    return new_task


@router.put("/tasks/{task_id}")
def toggle_task(task_id: int):

    for task in tasks:

        if task["id"] == task_id:

            task["completed"] = not task["completed"]

            return task

    return {"message": "Task not found"}


@router.delete("/tasks/{task_id}")
def delete_task(task_id: int):

    global tasks

    tasks = [
        task for task in tasks
        if task["id"] != task_id
    ]

    return {"message": "Task deleted"}
    
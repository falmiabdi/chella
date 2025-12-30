import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/hooks";
import { getTodaysTask, completeTask } from "../slice/tasksSlice";
import { Button } from "@/components/ui/button";

export default function TaskList() {
  const dispatch = useAppDispatch();

  const { tasks, loading, error, completingTaskId } = useAppSelector(
    (state) => state.tasks
  );

  useEffect(() => {
    dispatch(getTodaysTask());
  }, [dispatch]);

  if (loading) {
    return <div className="p-4">Loading...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-500">{error}</div>;
  }

  return (
    <div>
      <div className="p-4 border border-gray-400 space-y-3">
        {tasks.length === 0 && <p>No tasks for today</p>}

        {tasks.map((task) => (
          <div
            key={task.id}
            className="px-5 py-3 bg-gray-800 flex justify-between items-center rounded"
          >
            <div>
              <h1 className="font-semibold">{task.title}</h1>
              <p>Reward: {task.rewardAmount}</p>
              <p>Date: {task.taskDate}</p>
            </div>

            <Button
              disabled={task.completed || completingTaskId === task.id}
              onClick={() => dispatch(completeTask(task.id))}
            >
              {task.completed ? "Completed" : "Complete"}
            </Button>
          </div>
        ))}
      </div>
      <div className="justify-center mt-10  items-center ">
        <Button
          onClick={() => dispatch}
          className=" py-3 px-4  rounded-md bg-gray-800  text-white  "
        >
          Get My Completed Task
        </Button>
      </div>
    </div>
  );
}

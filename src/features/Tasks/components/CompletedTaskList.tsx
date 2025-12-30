import React from "react";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/hooks";
import { myCompletedTask } from "../slice/tasksSlice";
const CompletedTaskList = () => {
  const dispatch = useAppDispatch();
  const completedTasks = useAppSelector((state) => state.tasks.completedTasks);
  const loading = useAppSelector((state) => state.tasks.loading);
  useEffect(() => {
    dispatch(myCompletedTask());
  }, [dispatch]);
  if (loading) return <p>loading....</p>;
  return (
    <div>
      {completedTasks.map((task) => (
        <div className="justify-between items-center text-white  flex gap-3 bg-gray-800 py-3">
          <h1 className="font-semibold">{task.title}</h1>
          <p>Reward: {task.rewardAmount}</p>
          <p>Date: {task.taskDate}</p>
        </div>
      ))}
    </div>
  );
};

export default CompletedTaskList;

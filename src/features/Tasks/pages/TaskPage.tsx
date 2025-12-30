import React from "react";
import TaskList from "../components/TaskList";
import CompletedTaskList from "../components/CompletedTaskList";
const TaskPage = () => {
  return (
    <div>
      <TaskList />
      <CompletedTaskList />
    </div>
  );
};

export default TaskPage;

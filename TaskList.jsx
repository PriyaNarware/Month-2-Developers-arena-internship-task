import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

export default function TaskList() {
  const { tasks, removeTask } = useContext(TaskContext);

  if (tasks.length === 0) return <p>No tasks yet!</p>;

  return (
    <ul>
      {tasks.map(({ id, text }) => (
        <li key={id}>
          {text}{" "}
          <button onClick={() => removeTask(id)} aria-label={`Remove task ${text}`}>
            X
          </button>
        </li>
      ))}
    </ul>
  );
}

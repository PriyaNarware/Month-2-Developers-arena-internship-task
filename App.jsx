import { TaskProvider } from "./context/TaskContext";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import ErrorBoundary from "./components/ErrorBoundary";

export default function App() {
  return (
    <TaskProvider>
      <div>
        <h1>Task Manager App</h1>
        <ErrorBoundary>
          <TaskForm />
          <TaskList />
        </ErrorBoundary>
      </div>
    </TaskProvider>
  );
}

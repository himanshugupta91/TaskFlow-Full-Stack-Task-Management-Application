import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import TaskLists from "./components/TaskListsScreen";
import CreateUpdateTaskListScreen from "./components/CreateUpdateTaskListScreen";
import TaskListScreen from "./components/TasksScreen";
import CreateUpdateTaskScreen from "./components/CreateUpdateTaskScreen";
import PageTransition from "./components/PageTransition";

function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={
          <PageTransition>
            <TaskLists />
          </PageTransition>
        } />
        <Route path="/new-task-list" element={
          <PageTransition>
            <CreateUpdateTaskListScreen />
          </PageTransition>
        } />
        <Route
          path="/edit-task-list/:listId"
          element={
            <PageTransition>
              <CreateUpdateTaskListScreen />
            </PageTransition>
          }
        />
        <Route path="/task-lists/:listId" element={
          <PageTransition>
            <TaskListScreen />
          </PageTransition>
        } />
        <Route
          path="/task-lists/:listId/new-task"
          element={
            <PageTransition>
              <CreateUpdateTaskScreen />
            </PageTransition>
          }
        />
        <Route
          path="/task-lists/:listId/edit-task/:taskId"
          element={
            <PageTransition>
              <CreateUpdateTaskScreen />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default App;

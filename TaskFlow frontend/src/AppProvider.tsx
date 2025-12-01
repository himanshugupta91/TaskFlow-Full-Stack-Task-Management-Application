import React, { useReducer, useEffect } from "react";
import axios from "axios";
import TaskList from "./domain/TaskList";
import Task from "./domain/Task";
import { AppContext, AppState, AppContextType } from "./context/AppContext";

type Action =
  | { type: "FETCH_TASKLISTS"; payload: TaskList[] }
  | { type: "GET_TASKLIST"; payload: TaskList }
  | { type: "CREATE_TASKLIST"; payload: TaskList }
  | { type: "UPDATE_TASKLIST"; payload: TaskList }
  | { type: "DELETE_TASKLIST"; payload: string }
  | { type: "FETCH_TASKS"; payload: { taskListId: string; tasks: Task[] } }
  | { type: "CREATE_TASK"; payload: { taskListId: string; task: Task } }
  | { type: "GET_TASK"; payload: { taskListId: string; task: Task } }
  | {
    type: "UPDATE_TASK";
    payload: { taskListId: string; taskId: string; task: Task };
  }
  | { type: "DELETE_TASK"; payload: { taskListId: string; taskId: string } };

// Action types
const FETCH_TASKLISTS = "FETCH_TASKLISTS";
const GET_TASKLIST = "GET_TASKLIST";
const CREATE_TASKLIST = "CREATE_TASKLIST";
const UPDATE_TASKLIST = "UPDATE_TASKLIST";
const DELETE_TASKLIST = "DELETE_TASKLIST";
const FETCH_TASKS = "FETCH_TASKS";
const CREATE_TASK = "CREATE_TASK";
const GET_TASK = "GET_TASK";
const UPDATE_TASK = "UPDATE_TASK";
const DELETE_TASK = "DELETE_TASK";

// Reducer
const reducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case FETCH_TASKLISTS:
      return { ...state, taskLists: action.payload };
    case GET_TASKLIST:
      return {
        ...state,
        taskLists: state.taskLists.some((wl) => wl.id === action.payload.id)
          ? state.taskLists.map((wl) =>
            wl.id === action.payload.id ? action.payload : wl
          )
          : [...state.taskLists, action.payload],
      };
    case CREATE_TASKLIST:
      return { ...state, taskLists: [...state.taskLists, action.payload] };
    case UPDATE_TASKLIST:
      return {
        ...state,
        taskLists: state.taskLists.map((wl) =>
          wl.id === action.payload.id ? action.payload : wl
        ),
      };
    case DELETE_TASKLIST:
      return {
        ...state,
        taskLists: state.taskLists.filter((wl) => wl.id !== action.payload),
      };
    case FETCH_TASKS:
      return {
        ...state,
        tasks: {
          ...state.tasks,
          [action.payload.taskListId]: action.payload.tasks,
        },
      };
    case CREATE_TASK:
      return {
        ...state,
        tasks: {
          ...state.tasks,
          [action.payload.taskListId]: [
            ...(state.tasks[action.payload.taskListId] || []),
            action.payload.task,
          ],
        },
      };
    case GET_TASK: {
      // Get existing tasks or initialize empty array
      const existingTasks = state.tasks[action.payload.taskListId] || [];

      // Check if task exists
      const taskExists = existingTasks.some(
        (task) => task.id === action.payload.task.id
      );

      // Either update existing task or add new one
      const updatedTasks = taskExists
        ? existingTasks.map((task) =>
          task.id === action.payload.task.id ? action.payload.task : task
        )
        : [...existingTasks, action.payload.task];

      return {
        ...state,
        tasks: {
          ...state.tasks,
          [action.payload.taskListId]: updatedTasks,
        },
      };
    }
    case UPDATE_TASK:
      return {
        ...state,
        tasks: {
          ...state.tasks,
          [action.payload.taskListId]: state.tasks[
            action.payload.taskListId
          ].map((task) =>
            task.id === action.payload.taskId ? action.payload.task : task
          ),
        },
      };
    case DELETE_TASK:
      return {
        ...state,
        tasks: {
          ...state.tasks,
          [action.payload.taskListId]: state.tasks[
            action.payload.taskListId
          ].filter((task) => task.id !== action.payload.taskId),
        },
      };
    default:
      return state;
  }
};

// Initial state
const initialState: AppState = {
  taskLists: [],
  tasks: {},
};

// Provider component
export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // API calls
  const api: AppContextType["api"] = React.useMemo(() => {
    const jsonHeaders = {
      headers: { "Content-Type": "application/json" },
    };

    return {
      fetchTaskLists: async () => {
        const response = await axios.get<TaskList[]>(
          "/task-lists",
          jsonHeaders
        );
        dispatch({ type: FETCH_TASKLISTS, payload: response.data });
      },
      getTaskList: async (id: string) => {
        const response = await axios.get<TaskList>(
          `/task-lists/${id}`,
          jsonHeaders
        );
        dispatch({ type: GET_TASKLIST, payload: response.data });
      },
      createTaskList: async (taskList) => {
        const response = await axios.post<TaskList>(
          "/task-lists",
          taskList,
          jsonHeaders
        );
        dispatch({ type: CREATE_TASKLIST, payload: response.data });
      },
      getTask: async (taskListId: string, taskId: string) => {
        const response = await axios.get<Task>(
          `/task-lists/${taskListId}/tasks/${taskId}`,
          jsonHeaders
        );
        dispatch({
          type: GET_TASK,
          payload: { taskListId, task: response.data },
        });
      },
      updateTaskList: async (id, taskList) => {
        const response = await axios.put<TaskList>(
          `/task-lists/${id}`,
          taskList,
          jsonHeaders
        );
        dispatch({ type: UPDATE_TASKLIST, payload: response.data });
      },
      deleteTaskList: async (id) => {
        await axios.delete(`/task-lists/${id}`, jsonHeaders);
        dispatch({ type: DELETE_TASKLIST, payload: id });
      },
      fetchTasks: async (taskListId) => {
        // Backend does not have /task-lists/:id/tasks, but returns tasks in the list object
        const response = await axios.get<TaskList>(
          `/task-lists/${taskListId}`,
          jsonHeaders
        );
        dispatch({
          type: FETCH_TASKS,
          payload: { taskListId, tasks: response.data.tasks || [] },
        });
      },
      createTask: async (taskListId, task) => {
        const response = await axios.post<Task>(
          `/task-lists/${taskListId}/tasks`,
          task,
          jsonHeaders
        );
        dispatch({
          type: CREATE_TASK,
          payload: { taskListId, task: response.data },
        });
      },
      updateTask: async (taskListId, taskId, task) => {
        const response = await axios.put<Task>(
          `/task-lists/${taskListId}/tasks/${taskId}`,
          task,
          jsonHeaders
        );
        dispatch({
          type: UPDATE_TASK,
          payload: { taskListId, taskId, task: response.data },
        });
      },
      deleteTask: async (taskListId, taskId) => {
        await axios.delete(
          `/task-lists/${taskListId}/tasks/${taskId}`,
          jsonHeaders
        );
        dispatch({ type: DELETE_TASK, payload: { taskListId, taskId } });
      },
    };
  }, []);

  useEffect(() => {
    api.fetchTaskLists();
  }, [api]);

  return (
    <AppContext.Provider value={{ state, api }}>{children}</AppContext.Provider>
  );
};

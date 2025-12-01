import { parseDate } from "@internationalized/date";
import {
  Button,
  Checkbox,
  DateInput,
  Spacer,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  Spinner,
} from "@nextui-org/react";
import { ArrowLeft, Edit, Plus, Trash, CheckCircle2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppContext } from "../hooks/useAppContext";
import Task from "../domain/Task";
import ThemeToggle from "./ThemeToggle";
import { TaskStatus } from "../domain/TaskStatus";
import { motion } from "framer-motion";

const TaskListScreen: React.FC = () => {
  const { state, api } = useAppContext();
  const { listId } = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Find task list directly from state instead of maintaining separate state
  const taskList = state.taskLists.find((tl) => listId === tl.id);

  // Single useEffect to handle all initial data loading
  useEffect(() => {
    const loadInitialData = async () => {
      if (!listId) return;

      setIsLoading(true);
      try {
        // Only fetch if we don't already have the task list
        if (!taskList) {
          await api.getTaskList(listId);
        }

        // Attempt to fetch tasks - this may 404 but we'll try anyway
        try {
          await api.fetchTasks(listId);
        } catch {
          console.log("Tasks not available yet");
        }
      } catch (error) {
        console.error("Error loading task list:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadInitialData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listId]);

  // Calculate completion percentage based on tasks
  const completionPercentage = React.useMemo(() => {
    if (listId && state.tasks[listId]) {
      const tasks = state.tasks[listId];
      const closeTaskCount = tasks.filter(
        (task) => task.status === TaskStatus.CLOSED
      ).length;
      return tasks.length > 0 ? (closeTaskCount / tasks.length) * 100 : 0;
    }
    return 0;
  }, [state.tasks, listId]);

  const toggleStatus = (task: Task) => {
    const id = listId;
    if (id && task.id) {
      const updatedTask = { ...task };
      updatedTask.status =
        task.status === TaskStatus.CLOSED ? TaskStatus.OPEN : TaskStatus.CLOSED;

      api
        .updateTask(id, task.id, updatedTask)
        .then(() => api.fetchTasks(id));
    }
  };


  const tableRows = () => {
    if (null != listId && null != state.tasks[listId]) {
      return state.tasks[listId].map((task, index) => (
        <TableRow
          key={task.id}
          className="border-t border-purple-500/10 hover:bg-white/5 transition-colors"
          style={{
            animationDelay: `${index * 0.05}s`,
          }}
        >
          <TableCell className="px-4 py-4">
            <Checkbox
              isSelected={TaskStatus.CLOSED == task.status}
              onValueChange={() => toggleStatus(task)}
              aria-label={`Mark task "${task.title}" as ${TaskStatus.CLOSED == task.status ? "open" : "closed"
                }`}
              classNames={{
                wrapper: "after:bg-gradient-to-br after:from-purple-500 after:to-blue-500"
              }}
            />
          </TableCell>
          <TableCell className="px-4 py-4">
            <span className={TaskStatus.CLOSED == task.status ? "line-through opacity-50" : ""}>
              {task.title}
            </span>
          </TableCell>
          <TableCell className="px-4 py-4">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${task.priority === 'HIGH' ? 'bg-red-500/20 text-red-400' :
              task.priority === 'MEDIUM' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-green-500/20 text-green-400'
              }`}>
              {task.priority}
            </span>
          </TableCell>
          <TableCell className="px-4 py-4">
            {task.dueDate && (
              <DateInput
                isDisabled
                defaultValue={parseDate(
                  new Date(task.dueDate).toISOString().split("T")[0]
                )}
                aria-label={`Due date for task "${task.title}"`}
                classNames={{
                  input: "text-sm"
                }}
              />
            )}
          </TableCell>
          <TableCell className="px-4 py-4">
            <div className="flex space-x-2">
              <Button
                variant="flat"
                size="sm"
                isIconOnly
                className="hover:bg-purple-500/20 transition-colors"
                aria-label={`Edit task "${task.title}"`}
                onClick={() =>
                  navigate(`/task-lists/${listId}/edit-task/${task.id}`)
                }
              >
                <Edit className="h-4 w-4" />
              </Button>
              <Button
                variant="flat"
                size="sm"
                isIconOnly
                className="hover:bg-red-500/20 transition-colors"
                onClick={() => {
                  const id = listId;
                  if (id && task.id) {
                    api.deleteTask(id, task.id);
                  }
                }}
                aria-label={`Delete task "${task.title}"`}
              >
                <Trash className="h-4 w-4" />
              </Button>
            </div>
          </TableCell>
        </TableRow>
      ));
    } else {
      return [];
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  return (
    <div className="min-h-screen p-8 pb-20">
      <ThemeToggle />
      <div className="max-w-7xl mx-auto fade-in">
        {/* Header Section */}
        <div className="glass-card p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Button
                isIconOnly
                variant="light"
                onPress={() => navigate("/")}
                aria-label="Back to task lists"
              >
                <ArrowLeft size={20} />
              </Button>
              <div>
                <h1 className="text-3xl font-bold gradient-text">
                  {taskList ? taskList.title : "Unknown Task List"}
                </h1>
                <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                  Manage your tasks • Click checkboxes to mark complete
                </p>
              </div>
            </div>

            <div className="flex space-x-2">
              <Button
                variant="flat"
                isIconOnly
                className="hover:bg-purple-500/20 transition-colors"
                aria-label={`Edit task list`}
                onClick={() => navigate(`/edit-task-list/${listId}`)}
              >
                <Edit className="h-5 w-5" />
              </Button>
              <Button
                variant="flat"
                isIconOnly
                className="hover:bg-red-500/20 transition-colors"
                aria-label={`Delete task list`}
                onClick={() => {
                  const id = listId;
                  if (id) {
                    api.deleteTaskList(id).then(() => navigate("/"));
                  }
                }}
              >
                <Trash className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Progress Section */}
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${completionPercentage}%` }}
                  aria-label="Task completion progress"
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="text-purple-400" size={20} />
              <span className="text-lg font-semibold">{Math.round(completionPercentage)}%</span>
            </div>
          </div>
        </div>

        {/* Add Task Button */}
        <Button
          onPress={() => navigate(`/task-lists/${listId}/new-task`)}
          className="w-full h-14 btn-gradient text-base font-semibold mb-6"
          startContent={<Plus size={22} strokeWidth={2.5} />}
        >
          Add New Task
        </Button>

        {/* Tasks Table */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="glass-card overflow-hidden"
        >
          <Table
            aria-label="Tasks list"
            removeWrapper
            classNames={{
              th: "bg-teal-500/10 text-teal-600 dark:text-teal-400 font-semibold",
              td: "text-gray-700 dark:text-gray-200"
            }}
          >
            <TableHeader>
              <TableColumn>STATUS</TableColumn>
              <TableColumn>TITLE</TableColumn>
              <TableColumn>PRIORITY</TableColumn>
              <TableColumn>DUE DATE</TableColumn>
              <TableColumn>ACTIONS</TableColumn>
            </TableHeader>
            <TableBody emptyContent="No tasks yet. Create one to get started!">
              {tableRows()}
            </TableBody>
          </Table>
        </motion.div>

        <Spacer y={6} />

        {/* Delete Button */}
        {/* The delete button was moved to the header section */}
      </div>
    </div>
  );
};

export default TaskListScreen;

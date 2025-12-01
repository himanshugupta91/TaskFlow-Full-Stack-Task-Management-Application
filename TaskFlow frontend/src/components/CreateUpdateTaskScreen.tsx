import React, { useEffect, useState } from "react";
import { Button, Input, Textarea, Card, Chip, Spinner } from "@nextui-org/react";
import { ArrowLeft, Save, Calendar } from "lucide-react";
import { useAppContext } from "../hooks/useAppContext";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { TaskPriority } from "../domain/TaskPriority";
import { DatePicker } from "@nextui-org/date-picker";
import { TaskStatus } from "../domain/TaskStatus";
import { parseDate } from "@internationalized/date";
import ThemeToggle from "./ThemeToggle";

const CreateUpdateTaskScreen: React.FC = () => {
  const { state, api } = useAppContext();
  const { listId, taskId } = useParams();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(true);
  const [isUpdate, setIsUpdate] = useState(false);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState<Date | undefined>(undefined);
  const [priority, setPriority] = useState(TaskPriority.MEDIUM);
  const [status, setStatus] = useState<TaskStatus | undefined>(undefined);

  // Load initial data
  useEffect(() => {
    const loadInitialData = async () => {
      if (!listId || !taskId) {
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        console.log("Loading initial data...");

        // First ensure we have the task list
        if (!state.taskLists.find(tl => tl.id === listId)) {
          await api.getTaskList(listId);
        }

        // Load the individual task
        const taskResponse = await api.getTask(listId, taskId);
        console.log("Task loaded:", taskResponse);

        // Check state after loading
        console.log("Current state after load:", state);

        // Get task from state
        const task = state.tasks[listId]?.find(t => t.id === taskId);
        console.log("Found task in state:", task);

        if (task) {
          console.log("Setting form values with task:", task);
          setTitle(task.title);
          setDescription(task.description || "");
          setDueDate(task.dueDate ? new Date(task.dueDate) : undefined);
          setPriority(task.priority || TaskPriority.MEDIUM);
          setStatus(task.status);
        }

        setIsUpdate(true);
      } catch (error) {
        console.error("Error loading task:", error);
        if (axios.isAxiosError(error)) {
          setError(error.response?.data?.message || error.message);
        } else {
          setError("An unknown error occurred");
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadInitialData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listId, taskId]);

  // Watch for task updates in state
  useEffect(() => {
    if (listId && taskId && state.tasks[listId]) {
      const task = state.tasks[listId].find(t => t.id === taskId);
      console.log("State updated, current task:", task);

      if (task) {
        console.log("Updating form with task from state update:", task);
        setTitle(task.title);
        setDescription(task.description || "");
        setDueDate(task.dueDate ? new Date(task.dueDate) : undefined);
        setPriority(task.priority || TaskPriority.MEDIUM);
        setStatus(task.status);
      }
    }
  }, [listId, taskId, state.tasks]);

  const createUpdateTask = async () => {
    try {
      if (!listId) return;

      if (isUpdate && taskId) {
        await api.updateTask(listId, taskId, {
          id: taskId,
          title,
          description,
          dueDate,
          priority,
          status,
        });
      } else {
        await api.createTask(listId, {
          title,
          description,
          dueDate,
          priority,
          status: undefined,
        });
      }

      navigate(`/task-lists/${listId}`);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || err.message);
      } else {
        setError("An unknown error occurred");
      }
    }
  };

  const handleDateChange = (date: Date | null) => {
    setDueDate(date || undefined);
  };

  const formatDateForPicker = (date: Date | undefined) => {
    if (!date) return undefined;
    return date.toISOString().split('T')[0];
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8 flex items-center justify-center">
      <ThemeToggle />
      <div className="w-full max-w-2xl fade-in">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-6">
          <Button
            isIconOnly
            variant="light"
            onPress={() => navigate(`/task-lists/${listId}`)}
            aria-label="Back to tasks"
          >
            <ArrowLeft size={20} />
          </Button>
          <div>
            <h1 className="text-3xl font-bold gradient-text">
              {isUpdate ? "Edit Task" : "Create Task"}
            </h1>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              {isUpdate ? "Update task details" : "Add a new task with priority and due date"}
            </p>
          </div>
        </div>

        {/* Form Container */}
        <div className="glass-card p-8">
          {error && (
            <Card className="mb-6 p-4 bg-red-500/10 border border-red-500/30">
              <p className="text-red-400">{error}</p>
            </Card>
          )}

          <form onSubmit={(e) => { e.preventDefault(); createUpdateTask(); }} className="space-y-6">
            <Input
              label="Title"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              fullWidth
              classNames={{
                input: "bg-transparent",
                inputWrapper: "modern-input-wrapper"
              }}
            />

            <Textarea
              label="Description"
              placeholder="Enter task description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              fullWidth
              minRows={3}
              classNames={{
                input: "bg-transparent",
                inputWrapper: "modern-input-wrapper"
              }}
            />

            <div>
              <label className="text-sm text-gray-400 mb-2 block flex items-center">
                <Calendar size={16} className="mr-2" />
                Due Date (optional)
              </label>
              <DatePicker
                defaultValue={dueDate ? parseDate(formatDateForPicker(dueDate)!) : undefined}
                onChange={(newDate) => handleDateChange(newDate ? new Date(newDate.toString()) : null)}
                classNames={{
                  base: "w-full",
                  inputWrapper: "modern-input-wrapper"
                }}
              />
            </div>

            <div>
              <label className="text-sm text-gray-400 mb-3 block">Priority Level</label>
              <div className="flex justify-between gap-2">
                {Object.values(TaskPriority).map((p) => (
                  <Chip
                    key={p}
                    onClick={() => setPriority(p)}
                    className={`cursor-pointer transition-all ${priority === p
                      ? 'bg-gradient-to-br from-purple-500 to-blue-500 text-white scale-105'
                      : 'modern-input-wrapper'
                      }`}
                    variant={priority === p ? "solid" : "bordered"}
                  >
                    {p}
                  </Chip>
                ))}
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-12 btn-gradient text-base font-semibold"
              startContent={<Save size={20} strokeWidth={2.5} />}
            >
              {isUpdate ? "Update Task" : "Create Task"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateUpdateTaskScreen;
import React, { useEffect, useState } from "react";
import { Button, Input, Textarea, Card } from "@nextui-org/react";
import { ArrowLeft, Save } from "lucide-react";
import { useAppContext } from "../hooks/useAppContext";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import ThemeToggle from "./ThemeToggle";

const CreateUpdateTaskListScreen: React.FC = () => {
  const { state, api } = useAppContext();

  const { listId } = useParams();

  const [isUpdate, setIsUpdate] = useState(false);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("" as string | undefined);

  // Get a handle on the router
  const navigate = useNavigate();

  const findTaskList = (taskListId: string) => {
    const filteredTaskLists = state.taskLists.filter(
      (tl) => taskListId == tl.id
    );
    if (filteredTaskLists.length === 1) {
      return filteredTaskLists[0];
    }
    return null;
  };

  const populateTaskList = (taskListId: string) => {
    const taskList = findTaskList(taskListId);
    if (null != taskList) {
      console.log("FOUND TASK LIST");
      setTitle(taskList.title);
      setDescription(taskList.description);
      setIsUpdate(true);
    }
  };

  useEffect(() => {
    if (null != listId) {
      console.log(`ID is ${listId}`);
      if (null == state.taskLists) {
        console.log("Fetching task lists");
        api.fetchTaskLists().then(() => populateTaskList(listId));
      } else {
        populateTaskList(listId);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listId]);

  const createUpdateTaskList = async () => {
    try {
      if (isUpdate && null != listId) {
        await api.updateTaskList(listId, {
          id: listId,
          title: title,
          description: description,
          count: undefined,
          progress: undefined,
          tasks: undefined,
        });
      } else {
        await api.createTaskList({
          title: title,
          description: description,
          count: undefined,
          progress: undefined,
          tasks: undefined,
        });
      }

      // Success navigate to home
      navigate("/");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || err.message);
      } else {
        setError("An unknown error occurred");
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createUpdateTaskList();
  };

  return (
    <div className="min-h-screen p-8 flex items-center justify-center">
      <ThemeToggle />
      <div className="w-full max-w-2xl fade-in">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-6">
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
              {isUpdate ? "Edit Task List" : "Create Task List"}
            </h1>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              {isUpdate ? "Update your task list details" : "Group related tasks together"}
            </p>
          </div>
        </div>

        {/* Form Container */}
        <div className="glass-card p-8">
          {error.length > 0 && (
            <Card className="mb-4 p-4 bg-red-500/10 border border-red-500/30">
              <p className="text-red-400">{error}</p>
            </Card>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Title"
              placeholder="Enter task list title"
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
              placeholder="Enter task list description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              fullWidth
              minRows={4}
              classNames={{
                input: "bg-transparent",
                inputWrapper: "modern-input-wrapper"
              }}
            />

            <Button
              type="submit"
              className="w-full h-12 btn-gradient text-base font-semibold"
              startContent={<Save size={20} strokeWidth={2.5} />}
            >
              {isUpdate ? "Update Task List" : "Create Task List"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateUpdateTaskListScreen;

import { Button, Card, CardBody } from "@nextui-org/react";
import { List, Plus, CheckCircle2 } from "lucide-react";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../hooks/useAppContext";
import ThemeToggle from "./ThemeToggle";
import { motion } from "framer-motion";

const TaskLists: React.FC = () => {
  const { state, api } = useAppContext();

  useEffect(() => {
    if (null == state.taskLists) {
      api.fetchTaskLists();
    }
  }, [state, api]);

  const navigate = useNavigate();

  const handleCreateTaskList = () => {
    navigate("/new-task-list");
  };

  const handleSelectTaskList = (taskListId: string | undefined) => {
    navigate(`/task-lists/${taskListId}`);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen p-8 pb-20" style={{ background: 'var(--bg-primary)' }}>
      <ThemeToggle />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 mt-8">
          <h1 className="text-5xl font-bold mb-3 gradient-text">TaskFlow</h1>
          <p style={{ color: 'var(--text-secondary)' }} className="text-lg mb-6">
            Simple task management for everyone
          </p>

          {/* Info Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto mb-8">
            <div className="p-4 rounded-lg" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
              <div className="text-2xl mb-2">📋</div>
              <h3 className="font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>Organize Tasks</h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Create lists to group related tasks
              </p>
            </div>
            <div className="p-4 rounded-lg" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
              <div className="text-2xl mb-2">✅</div>
              <h3 className="font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>Track Progress</h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                See completion status at a glance
              </p>
            </div>
            <div className="p-4 rounded-lg" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
              <div className="text-2xl mb-2">🎯</div>
              <h3 className="font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>Set Priorities</h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Mark tasks as high, medium, or low
              </p>
            </div>
          </div>
        </div>

        {/* Create Button */}
        <div className="flex justify-center mb-8">
          <Button
            onPress={handleCreateTaskList}
            className="h-16 px-8 btn-gradient text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all"
            startContent={<Plus size={24} strokeWidth={2.5} />}
            size="lg"
          >
            Create New Task List
          </Button>
        </div>

        {/* Task Lists */}
        {state.taskLists.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex p-8 rounded-2xl mb-6" style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)'
            }}>
              <List size={64} style={{ color: 'var(--text-secondary)', opacity: 0.5 }} />
            </div>
            <h3 className="text-2xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
              No task lists yet
            </h3>
            <p style={{ color: 'var(--text-secondary)' }} className="mb-6 max-w-md mx-auto">
              Create your first task list to get started organizing your work.
              You can group related tasks together and track your progress.
            </p>

            {/* Quick Tips */}
            <div className="max-w-lg mx-auto mb-8 p-6 rounded-lg text-left" style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)'
            }}>
              <h4 className="font-semibold mb-3 flex items-center" style={{ color: 'var(--text-primary)' }}>
                <span className="mr-2">💡</span> Quick Tips
              </h4>
              <ul className="space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                <li>• Create separate lists for work, personal, and shopping</li>
                <li>• Add tasks with priorities to stay focused</li>
                <li>• Set due dates to never miss deadlines</li>
                <li>• Track progress with visual indicators</li>
              </ul>
            </div>
          </div>
        ) : (
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {state.taskLists.map((list) => (
              <motion.div key={list.id} variants={item}>
                <Card
                  isPressable
                  onPress={() => handleSelectTaskList(list.id)}
                  className="glass-card card-hover border-none bg-transparent h-full w-full"
                >
                  <CardBody className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="p-3 rounded-lg bg-gradient-to-br from-teal-500/20 to-emerald-500/20 mr-3">
                        <List size={24} className="text-teal-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                          {list.title}
                        </h3>
                        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                          {list.count} {list.count === 1 ? 'task' : 'tasks'}
                        </p>
                      </div>
                    </div>

                    {/* Progress */}
                    <div className="mt-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                          Progress
                        </span>
                        <div className="flex items-center">
                          <CheckCircle2 size={14} className="text-teal-400 mr-1" />
                          <span className="text-xs font-semibold text-teal-400">
                            {list.progress ? Math.round(list.progress * 100) : 0}%
                          </span>
                        </div>
                      </div>
                      <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--bg-secondary)' }}>
                        <div
                          className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full transition-all duration-500"
                          style={{ width: `${list.progress ? list.progress * 100 : 0}%` }}
                        />
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default TaskLists;

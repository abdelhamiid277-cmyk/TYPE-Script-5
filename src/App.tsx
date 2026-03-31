import React, { useState, useEffect } from "react";
import "./App.css";
import { motion, AnimatePresence } from "framer-motion";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";

type Task = {
  id: number;
  text: string;
  done: boolean;
};

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [dark, setDark] = useState(false);

  // Load tasks from localStorage
  useEffect(() => {
    const data = localStorage.getItem("tasks");
    if (data) setTasks(JSON.parse(data));
  }, []);

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: task, done: false }]);
    setTask("");
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleDone = (id: number) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  };

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const newTasks = Array.from(tasks);
    const [moved] = newTasks.splice(result.source.index, 1);
    newTasks.splice(result.destination.index, 0, moved);
    setTasks(newTasks);
  };

  return (
    <div className={`App ${dark ? "dark" : ""}`}>
      {/* Shapes */}
      <div className="shape one"></div>
      <div className="shape two"></div>

      <div className="card">
        <div className="card-header">
          <motion.h2
  className="title"
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}
>
  Todo Tasks
</motion.h2>

          <button
            className="toggle-btn"
            onClick={() => setDark(!dark)}
          >
            {dark ? (
              <svg width="22" height="22" fill="white" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="5" />
              </svg>
            ) : (
              <svg width="22" height="22" fill="white" viewBox="0 0 24 24">
                <path d="M21 12.79A9 9 0 0111.21 3c0 .34.02.67.05 1A7 7 0 1019 19c.33.03.66.05 1 .05z" />
              </svg>
            )}
          </button>
        </div>

        {/* Input */}
        <div className="input-container">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Ajouter une tâche..."
          />
          <button onClick={addTask}>
            <svg width="20" height="20" fill="white" viewBox="0 0 24 24">
              <path d="M12 5v14M5 12h14" stroke="white" strokeWidth="2" />
            </svg>
          </button>
        </div>

        {/* Drag & Drop */}
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="tasks">
            {(provided) => (
              <ul
                className="task-list"
                ref={provided.innerRef}
                {...provided.droppableProps}
              >
                <AnimatePresence>
                  {tasks.map((t, index) => (
                    <Draggable
                      key={t.id}
                      draggableId={t.id.toString()}
                      index={index}
                    >
                      {(provided) => (
                        <motion.div
                          className="task-item"
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          layout
                          initial={{ opacity: 0, y: -20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 50 }}
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                        >
                          {/* FIX HERE */}
                          <div
                            {...provided.dragHandleProps}
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              width: "100%",
                            }}
                          >
                            <span
                              className={`task-text ${
                                t.done ? "task-done" : ""
                              }`}
                              onClick={() => toggleDone(t.id)}
                            >
                              {t.text}
                            </span>

                            <button
                              className="delete-btn"
                              onClick={() => deleteTask(t.id)}
                            >
                              <svg
                                width="20"
                                height="20"
                                fill="red"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  d="M3 6h18M8 6v14h8V6M10 11v6M14 11v6M9 6V4h6v2"
                                  stroke="red"
                                  strokeWidth="2"
                                />
                              </svg>
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </AnimatePresence>
              </ul>
            )}
          </Droppable>
        </DragDropContext>
      </div>
    </div>
  );
}

export default App;
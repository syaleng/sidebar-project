import { useState } from 'react';

export default function Tasks({ tasks, onAdd, onDelete }) {
  const [enteredTask, setEnteredTask] = useState('');

  function handleAddTask() {
    const taskText = enteredTask.trim();

    if (!taskText) {
      return;
    }

    onAdd(taskText);
    setEnteredTask('');
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      handleAddTask();
    }
  }

  return (
    <section>
      <h2 className="text-2xl font-bold text-stone-700">Tasks</h2>
      <div className="my-4 flex items-center gap-4">
        <input
          className="w-64 rounded-sm bg-stone-200 px-2 py-1 text-stone-700 focus:outline-none focus:ring-2 focus:ring-stone-400"
          aria-label="New task"
          value={enteredTask}
          onChange={(event) => setEnteredTask(event.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          className="text-stone-700 transition-colors hover:text-stone-950"
          onClick={handleAddTask}
        >
          Add Task
        </button>
      </div>

      {tasks.length === 0 ? (
        <p className="my-4 text-stone-800">
          This project does not have any tasks yet.
        </p>
      ) : (
        <ul className="mt-8 rounded-md bg-stone-100 p-4">
          {tasks.map((task) => (
            <li key={task.id} className="my-4 flex justify-between">
              <span>{task.text}</span>
              <button
                className="text-stone-700 transition-colors hover:text-red-500"
                onClick={() => onDelete(task.id)}
              >
                Clear
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

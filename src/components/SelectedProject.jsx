import { useRef } from 'react';
import Model from './Model.jsx';
import Tasks from './Tasks.jsx';

export default function SelectedProject({
  project,
  onDelete,
  onAddTask,
  onDeleteTask,
  tasks,
}) {
  const deleteConfirmationModal = useRef();
  const formattedDate = new Date(project.dueDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <>
      <Model
        ref={deleteConfirmationModal}
        actions={
          <>
            <button className="rounded-md px-5 py-2 text-stone-700 transition-colors hover:bg-stone-200">
              Cancel
            </button>
            <button
              className="rounded-md bg-red-700 px-5 py-2 text-white transition-colors hover:bg-red-800"
              onClick={onDelete}
            >
              Delete
            </button>
          </>
        }
      >
        <h2 className="text-xl font-bold text-stone-700">Delete project?</h2>
        <p className="mt-2 text-stone-600">
          Are you sure you want to delete this record? This action cannot be undone.
        </p>
      </Model>
      <div className="w-[35rem] mt-16">
      <header className="pb-4 mb-4 border-b-2 border-stone-300">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-stone-600">
            {project.title}
          </h1>
          <button
            className="text-stone-600 hover:text-stone-950"
            onClick={() => deleteConfirmationModal.current.open()}
          >
            Delete
          </button>
        </div>
        <p className="mb-4 text-stone-400">{formattedDate}</p>
        <p className="whitespace-pre-wrap text-stone-600">
          {project.description}
        </p>
      </header>
      <Tasks tasks={tasks} onAdd={onAddTask} onDelete={onDeleteTask} />
      </div>
    </>
  );
}

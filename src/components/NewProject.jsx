import Input from './Input.jsx';
import Model from './Model.jsx';
import { useRef } from 'react';

function NewProject({ onAdd, onCancel }) {
    const modal = useRef();
    const title=useRef();
    const description =useRef();
    const dueDate =useRef();

    function handleSave() {
        const enteredTitle = title.current.value;
        const enteredDescription = description.current.value;
        const enteredDueDate = dueDate.current.value;

        if (
          enteredTitle.trim() === '' ||
          enteredDescription.trim() === '' ||
          enteredDueDate.trim() === ''
        ) {
          modal.current.open();
          return;
        }

        onAdd({
          title: enteredTitle.trim(),
          description: enteredDescription.trim(),
          dueDate: enteredDueDate,
        });
    }

  return (
    <>
      <Model ref={modal}>
        <h2 className="text-xl font-bold text-stone-700">Invalid input</h2>
        <p className="mt-2 text-stone-600">
          Oops... looks like you forgot to enter a value.
        </p>
        <p className="mt-1 text-stone-600">
          Please make sure you provide a valid value for every input field.
        </p>
      </Model>
      <div className = "w-[35rem] mt-16">
      <menu className="flex items-center justify-end gap-4 my-4">
        <li>
          <button className="text-stone-800 hover:text-stone-950" onClick={onCancel}>Cancel</button>
        </li>
        <li>
          <button className="px-6 py-2 bg-stone-800 text-stone-50 hover:bg-stone-950" onClick={handleSave}>
            Save</button> 
        </li>
      </menu>
      <div>
        <Input label="Title" ref={title} />
        <Input label="Description" textarea ref={description} />
        <Input label="Due Date" type="date" ref={dueDate} />
      </div>
      </div>
    </>
  );
}

export default NewProject

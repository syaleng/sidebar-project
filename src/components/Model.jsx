import { forwardRef, useImperativeHandle, useRef } from 'react';
import { createPortal } from 'react-dom';

const Model = forwardRef(function Model({ children, actions }, ref) {
  const dialog = useRef();

  useImperativeHandle(ref, () => ({
    open() {
      dialog.current.showModal();
    },
  }));

  return createPortal(
    <dialog
      ref={dialog}
      className="fixed inset-0 m-auto w-[min(90%,32rem)] rounded-xl border-0 bg-stone-50 p-6 text-stone-700 shadow-2xl backdrop:bg-stone-900/80 backdrop:backdrop-blur-sm"
    >
      {children}
      <form method="dialog" className="mt-6 flex justify-end gap-3">
        {actions ?? (
          <button className="rounded-md bg-stone-800 px-5 py-2 text-stone-50 transition-colors hover:bg-stone-950 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:ring-offset-2">
            Okay
          </button>
        )}
      </form>
    </dialog>,
    document.getElementById('model-root'),
  );
});

export default Model;

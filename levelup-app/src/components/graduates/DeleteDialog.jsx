import { useEffect } from "react";
import FullName from "./FullName.jsx";

/** Confirmation popup shown before deleting. Design: delete_graduate_popup.png */
function DeleteDialog({ graduate, busy, error, onConfirm, onCancel }) {
  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && !busy && onCancel();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [busy, onCancel]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-6"
      onClick={() => !busy && onCancel()}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-title"
        className="anim-pop-in w-full max-w-md bg-orbit-green px-8 py-10 text-center text-black-hole"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="text-pixel text-xl">Delete graduate</p>
        <h2 id="delete-title" className="mt-2 text-5xl">Delete</h2>
        <p className="mt-2 text-2xl">
          <FullName graduate={graduate} />
        </p>

        {error && <p role="alert" className="text-pixel mt-4 text-xl text-rocket-red">{error}</p>}

        <div className="mt-8 flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className="btn-pill w-64 py-3 text-2xl text-rocket-red hover:bg-rocket-red hover:text-orbit-green"
          >
            {busy ? "Deleting..." : "Delete"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            autoFocus
            className="btn-pill w-64 py-3 text-2xl text-alien-green hover:bg-alien-green hover:text-orbit-green"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteDialog;

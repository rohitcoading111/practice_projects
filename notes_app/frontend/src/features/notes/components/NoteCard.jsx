import React from "react";

const NotesCard = ({ note }) => {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#12121a] p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/5">

      {/* Note Content */}
      <div>
        <div className="mb-4 flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold text-white break-words">
            {note.title}
          </h3>

          <span className="shrink-0 rounded-lg bg-indigo-500/10 px-2 py-1 text-xs text-indigo-400">
            Note
          </span>
        </div>

        <p className="whitespace-pre-wrap break-words text-sm leading-6 text-gray-400">
          {note.description}
        </p>
      </div>

      {/* Actions */}
      <div className="mt-6 flex items-center justify-end gap-2 border-t border-white/5 pt-4">
      <button className="rounded-lg px-3 py-2 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white">
          Edit
        </button>
        
        <button className="rounded-lg px-3 py-2 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white">
          Edit
        </button>

        <button className="rounded-lg px-3 py-2 text-sm text-red-400 transition hover:bg-red-500/10">
          Delete
        </button>
      </div>

    </article>
  );
};

export default NotesCard;

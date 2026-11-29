import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useNote } from "../hooks/useNotes.js";

const NotePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    singleNote,
    loading,
    errors,
    getSingleNote,
    updateNote
  } = useNote();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    getSingleNote(id);
  }, [id]);

  useEffect(() => {
    if (singleNote) {
      setTitle(singleNote.title || "");
      setDescription(singleNote.description || "");
    }
  }, [singleNote]);


  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
        title,
        description
    }

    updateNote(id,data);

  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0f] text-white">
        Loading note...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] px-4 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-3xl">

        <div className="mb-8 flex items-center justify-between">
          <button
            onClick={() => navigate("/notes")}
            className="text-sm text-gray-400 hover:text-white"
          >
            ← Back to Notes
          </button>

          <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-400">
            Note Editor
          </span>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#12121a] p-6 shadow-2xl sm:p-8">

          <form onSubmit={handleSubmit}>

            <div className="mb-6">
              <label className="mb-3 block text-sm font-medium text-gray-400">
                Note Title
              </label>

              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter your note title..."
                className="w-full border-b border-white/10 bg-transparent pb-4 text-2xl font-semibold text-white outline-none placeholder:text-gray-600 focus:border-indigo-500 sm:text-3xl"
              />
            </div>

            <div>
              <label className="mb-3 block text-sm font-medium text-gray-400">
                Note Description
              </label>

              <textarea
                rows="12"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write something here..."
                className="w-full resize-y rounded-xl border border-white/10 bg-[#0a0a0f] p-4 text-sm leading-7 text-gray-300 outline-none placeholder:text-gray-600 focus:border-indigo-500"
              />
            </div>

            {errors && (
              <p className="mt-4 text-sm text-red-400">
                {errors}
              </p>
            )}

            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-white/5 pt-6 sm:flex-row sm:items-center sm:justify-between">

              <p className="text-xs text-gray-500">
                Edit your note and save your changes.
              </p>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => navigate("/notes")}
                  className="rounded-xl border border-white/10 px-5 py-2.5 text-sm text-gray-300 hover:bg-white/5"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-500"
                >
                  Update Note
                </button>
              </div>

            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NotePage;

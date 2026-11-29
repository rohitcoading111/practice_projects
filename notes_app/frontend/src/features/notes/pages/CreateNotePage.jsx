import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useNote } from "../hooks/useNotes.js";

const CreateNotePage = () => {
  const navigate = useNavigate();

  const { createNote, loading, errors } = useNote();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();

  console.log("Submit triggered");

  const data = {
    title,
    description,
  };

  console.log("Sending data:", data);

  const result = await createNote(data);

  console.log("Thunk result:", result);
};

  return (
    <div className="min-h-screen bg-[#0a0a0f] px-4 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-3xl">

        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <button
            onClick={() => navigate("/notes")}
            className="text-sm text-gray-400 hover:text-white"
          >
            ← Back to Notes
          </button>

          <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-400">
            New Note
          </span>
        </div>

        {/* Form Card */}
        <div className="rounded-3xl border border-white/10 bg-[#12121a] p-6 shadow-2xl sm:p-8">

          <form onSubmit={handleSubmit}>

            {/* Title */}
            <div className="mb-6">
              <label className="mb-3 block text-sm font-medium text-gray-400">
                Note Title
              </label>

              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter your note title..."
                required
                className="w-full border-b border-white/10 bg-transparent pb-4 text-2xl font-semibold text-white outline-none placeholder:text-gray-600 focus:border-indigo-500 sm:text-3xl"
              />
            </div>

            {/* Description */}
            <div>
              <label className="mb-3 block text-sm font-medium text-gray-400">
                Note Description
              </label>

              <textarea
                rows="12"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write something here..."
                required
                className="w-full resize-y rounded-xl border border-white/10 bg-[#0a0a0f] p-4 text-sm leading-7 text-gray-300 outline-none placeholder:text-gray-600 focus:border-indigo-500"
              />
            </div>

            {/* Error */}
            {errors && (
              <p className="mt-4 text-sm text-red-400">
                {errors}
              </p>
            )}

            {/* Footer */}
            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-white/5 pt-6 sm:flex-row sm:items-center sm:justify-between">

              <p className="text-xs text-gray-500">
                Create a new note and save your thoughts.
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
                  disabled={loading}
                  className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
                >
                  {loading ? "Creating..." : "Create Note"}
                </button>
              </div>

            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateNotePage;

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useNote } from "../hooks/useNotes.js";
import NotesList from "../components/NotesList.jsx";

const NotesPage = () => {
  const navigate = useNavigate();

  const { notes, fetchNotes, loading, errors } = useNote();

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f] px-4 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <header className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              My Notes
            </h1>

            <p className="mt-2 text-sm text-gray-400">
              Capture your thoughts and ideas.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => navigate("/ai-chat")}
              className="rounded-xl border border-white/10 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/5"
            >
              AI Chat
            </button>

            <button
              onClick={() => navigate("/notes/create")}
              className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-indigo-500"
            >
              + Create Note
            </button>
          </div>
        </header>

        {/* Loading */}
        {loading && (
          <div className="py-16 text-center text-gray-400">
            Loading notes...
          </div>
        )}

        {/* Error */}
        {!loading && errors && (
          <div className="py-16 text-center text-red-400">
            {errors}
          </div>
        )}

        {/* Empty State */}
        {!loading && !errors && notes?.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-[#12121a] py-16 text-center">
            <h2 className="text-xl font-semibold">
              No notes yet
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Create your first note to get started.
            </p>

            <button
              onClick={() => navigate("/notes/create")}
              className="mt-6 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm text-white transition hover:bg-indigo-500"
            >
              Create Your First Note
            </button>
          </div>
        )}

        {/* Notes List */}
        {!loading && !errors && notes?.length > 0 && (
          <NotesList notes={notes} />
        )}

      </div>
    </div>
  );
};

export default NotesPage;

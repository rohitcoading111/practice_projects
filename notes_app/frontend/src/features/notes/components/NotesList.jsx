import NotesCard from "./NoteCard.jsx";

const NotesList = ({ notes }) => {
  return (
    <section className="mt-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {notes.map((note) => (
          <NotesCard key={note._id} note={note} />
        ))}
      </div>
    </section>
  );
};

export default NotesList;

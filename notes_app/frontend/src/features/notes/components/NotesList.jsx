import NotesCard from "./NoteCard"
const NotesList = ({ notes }) => {
  return (
    <section className="mt-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
       {notes.map((note)=>{
        return <NotesCard key={note._id} note={notes} />
       })}
      </div>
    </section>
  )
}

export default NotesList
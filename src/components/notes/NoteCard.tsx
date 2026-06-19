import { useState } from "react";
import { notesService } from "../../services/notes.service";
import { useNotesStore } from "../../store/notes.store";
import type { Note } from "../../types/note";
import EditNoteModal from "./EditNoteModal";
import TagSelector from "../tags/TagSelector";

interface Props {
    note: Note;
}

export default function NoteCard({ note }: Props) {
    const updateNote = useNotesStore(state => state.updateNote);
    const removeNote = useNotesStore(state => state.removeNote);

    const [editing, setEditing] = useState(false);

    const archive = async () => {
        const updated = await notesService.toggleArchive(note.id);

        console.log(updated);

        updateNote(updated);
    }

    const remove = async () => {
        await notesService.remove(note.id);

        removeNote(note.id);
    }

    if (editing) {
        return (
            <EditNoteModal
                note={note}
                onClose={() => setEditing(false)}
            />
        )
    }

    return (
        <div className="bg-white rounded-xl shadow border p-5 h-full flex flex-col">
            <div className="flex-1">

                <h3 className="font-semibold text-lg text-slate-800 line-clamp-2 mb-3">{note.title}</h3>

                <p className="text-slate-600 my-2 line-clamp-4 leading relaxed">
                    {note.content}
                </p>
            </div>

            <TagSelector note={note} />

            <div className="flex flex-wrap gap-2 mt-3">
                {
                    note.tags?.map(tag => (
                        <span
                            key={tag.id}
                            className="bg-slate-200 text-slate-700 px-3 py-1 rounded-full text-xs">
                            #{tag.name}
                        </span>
                    ))
                }
            </div>

            <div className="mt-5 flex justify-center gap-3">

                <button
                    onClick={archive}
                    className="bg-amber-500 px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-600 text-white transition cursor-pointer"
                >
                    {note.archived ? "Unarchive" : "Archive"}
                </button>

                <button
                    onClick={() => setEditing(true)}
                    className="px-4 py-2 rounded-lg text-sm bg-blue-500 text-white"
                >
                    Edit
                </button>

                <button
                    onClick={remove}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition cursor-pointer"
                >
                    Delete
                </button>
            </div>
        </div>
    )
}
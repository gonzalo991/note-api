import { useState, type FormEvent } from "react";
import { useNotesStore } from "../../store/notes.store";
import type { Note } from "../../types/note";
import { notesService } from "../../services/notes.service";

interface Props {
    note: Note;
    onClose: () => void;
}

export default function EditNoteModal({ note, onClose }: Props) {
    const updateNote = useNotesStore(state => state.updateNote);

    const [title, setTitle] = useState(note.title);
    const [content, setContent] = useState(note.content);

    const submit = async (e: FormEvent) => {
        e.preventDefault();

        const updated = await notesService.update(note.id, { title, content });

        updateNote(updated);

        onClose();
    }

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
            <form onSubmit={submit} className="bg-white rounded-xl p-6 w-full max-w-lg">
                <h2 className="text-xl font-bold mb-5">Edit Note</h2>

                <input
                    className="w-full border rounded-lg p-3 mb-3"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                />

                <textarea
                    className="w-full border rounded-lg p-3 h-32 mb-5"
                    value={content}
                    onChange={e => setContent(e.target.value)}
                />

                <div className="flex justify-end gap-3">
                    <button
                        type="button"
                        className="px-4 py-2 rounded-lg border"
                    >
                        Cancel
                    </button>

                    <button
                        className="bg-slate-900 text-white px-4 py-2 rounded-lg">
                        Save
                    </button>
                </div>
            </form>
        </div>
    )
}
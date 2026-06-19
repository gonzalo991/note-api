import { useState } from "react";
import { notesService } from "../../services/notes.service";
import { useNotesStore } from "../../store/notes.store";


export default function CreateNoteForm() {
    const addNote = useNotesStore(state => state.addNote);

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);

            const note = await notesService.create({ title, content });

            addNote(note);
        } catch (error) {
            console.log(error);
        } finally {
            setTitle("");
            setContent("");
            setLoading(false);
        }
    }

    return (
        <form
            onSubmit={submit}
            className="bg-white rounded-xl shadow p-5 mb-8">

            <h2 className="font-bold text-xl mb-4">
                Create note
            </h2>

            <input
                className="w-full border rounded-lg p-3 mb-3"
                placeholder="Title"
                value={title}
                onChange={
                    e => setTitle(e.target.value)
                }
            />

            <textarea
                className="w-full border rounded-lg p-3 mb-4 min-h-32"
                placeholder="Content"
                value={content}
                onChange={
                    e => setContent(e.target.value)
                }
            />

            <button className="bg-slate-900 text-white px-5 py-2 rounded-lg hover:bg-slate-700 cursor-pointer">
                {loading ? "Creating Note..." : "Create"}
            </button>
        </form>
    )
}
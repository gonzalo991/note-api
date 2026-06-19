import { useEffect } from "react";
import { useNotesStore } from "../../store/notes.store"
import { notesService } from "../../services/notes.service";
import CreateNoteForm from "../../components/notes/CreateNoteForm";
import NoteCard from "../../components/notes/NoteCard";
import CreateTagForm from "../../components/tags/CreateTagForm";
import { useTagsStore } from "../../store/tags.store";
import { tagsService } from "../../services/tags.service";

export default function Notes() {
    const loading = useNotesStore(state => state.loading);
    const notes = useNotesStore(state => state.notes);
    const filter = useNotesStore(state => state.filter);
    const tags = useTagsStore(state => state.tags);

    const setSelectedTags = useNotesStore(state => state.setSelectedTag);
    const setFilter = useNotesStore(state => state.setFilter);
    const setTags = useTagsStore(state => state.setTags);
    const setLoading = useNotesStore(state => state.setLoading);

    const selectedTag = useNotesStore(state => state.selectedTag);
    const filteredNotes = notes.filter(note => {

        console.log("filtro actual:", filter);
        if (filter === "active" && note.archived) {
            return false;
        }

        if (filter === "archived" && !note.archived) {
            return false;
        }

        if (selectedTag) {
            const hasTag = note.tags?.some(
                tag => tag.id === selectedTag
            );

            if (!hasTag) {
                return false;
            }
        }

        return true;
    })

    const setNotes = useNotesStore(state => state.setNotes);

    useEffect(() => {

        async function load() {
            try {
                setLoading(true);

                const notes = await notesService.getMyNotes();

                setNotes(notes);

                const tags = await tagsService.getAll();

                setTags(tags);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        }

        load()
    }, []);

    if (loading) {

        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-xl font-semibold text-slate-700">
                    Loading notes...
                </p>
            </div>
        );
    }



    return (
        <div className="min-h-screen p-8">
            <header className="flex justify-between mb-3">
                <h1 className="text-3xl font-bold text-center text-slate-800">My Notes</h1>
            </header>

            <CreateNoteForm />

            <CreateTagForm />

            <div className="flex gap-3 mb-6 flex-wrap">
                <button onClick={() => setFilter("all")}
                    className={`cursor-pointer px-4 py-2 rounded-lg ${filter === "all" ? "bg-slate-900 text-white" : "bg-white text-slate-600"}`}
                >
                    All
                </button>

                <button

                    onClick={() => setFilter("active")}

                    className={`cursor-pointer px-4 py-2 rounded-lg ${filter === "active" ? "bg-slate-900 text-white" : "bg-white text-slate-700"} `}>
                    Active
                </button>

                <button

                    onClick={() => setFilter("archived")}

                    className={`cursor-pointer px-4 py-2 rounded-lg ${filter === "archived" ? "bg-slate-900 text-white" : "bg-white text-slate-600"} `}
                >
                    Archived
                </button>
            </div>

            <div className="flex gap-2 flex-wrap mb-6">
                <button
                    onClick={() => setSelectedTags(null)}
                    className={`px-3 py-1 rounded-full transition
                    ${selectedTag === null ? "bg-slate-900 text-white" : "bg-white text-slate-700 border"}`}
                >
                    All Tags
                </button>

                {tags.map(tag => (
                    <button
                        key={tag.id}
                        onClick={() => setSelectedTags(tag.id)}
                        className={`cursor-pointer px-3 py-1 rounded-full transition
                        ${selectedTag === tag.id ? "bg-slate-900 text-white" : "bg-white text-slate-700 border"}`}>
                        {tag.name}
                    </button>
                ))
                }
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredNotes.map(note => (
                    <NoteCard key={note.id} note={note} />
                ))}
            </div>
        </div>
    )
}
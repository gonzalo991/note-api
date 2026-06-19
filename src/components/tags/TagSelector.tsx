import { tagsService } from "../../services/tags.service";
import { useTagsStore } from "../../store/tags.store";
import type { Note } from "../../types/note";
import { useNotesStore } from "../../store/notes.store";

interface Props {
    note: Note;
}

export default function TagSelector({ note }: Props) {
    const tags = useTagsStore(state => state.tags);
    const updateNote = useNotesStore(state => state.updateNote);

    const addTag = async (tagId: string) => {
        const updated = await tagsService.addToNote(note.id, tagId);

        updateNote({
            ...updated,
            tags: updated.tags ?? []
        });
    }

    const removeTag = async (tagId: string) => {
        const updated = await tagsService.removeFromNote(note.id, tagId);
        updateNote({
            ...updated,
            tags: updated.tags ?? []
        });
    }

    return (
        <div className="mt-4 flex flex-wrap gap-2">
            {
                note.tags?.map(tag => (
                    <button
                        key={tag.id}
                        onClick={() =>
                            removeTag(tag.id)
                        }
                        className="cursor-pointer bg-slate-800 text-white px-3 py-1 rounded-full text-xs">
                        #{tag.name}
                    </button>
                ))
            }
            {
                tags.filter(
                    tag =>
                        !note.tags?.some(
                            t => t.id === tag.id
                        )
                ).map(tag => (
                    <button
                        key={tag.id}
                        onClick={() =>
                            addTag(tag.id)
                        }
                        className="cursor-pointer bg-gray-200 px-3 py-1 rounded-full text-xs">
                        + {tag.name}
                    </button>
                ))
            }
        </div>
    )
}
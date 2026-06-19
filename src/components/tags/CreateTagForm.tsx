import { useEffect, useState } from "react";
import { tagsService } from "../../services/tags.service";
import { useTagsStore } from "../../store/tags.store";

export default function CreateTagForm() {
    const tags = useTagsStore(state => state.tags);

    const addTag =
        useTagsStore(
            state => state.addTag
        );

    const removeTag = useTagsStore(state => state.removeTag);

    const [name, setName] = useState("");

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();

        const tag = await tagsService.create({ name });

        addTag(tag);
        setName("");
    }

    const remove = async (id: string) => {
        await tagsService.delete(id);

        removeTag(id);
    }

    useEffect(() => {
        tagsService.getAll()
            .then(useTagsStore
                .getState().setTags);
    }, [])

    return (
        <div>
            <form
                onSubmit={submit}
                className="flex gap-3 mb-6"
            >
                <input
                    className="border rounded-lg px-3 py-2"
                    placeholder="New tag"
                    value={name}
                    onChange={
                        e => setName(e.target.value)
                    }
                />

                <button className="cursor-pointer bg-slate-900 text-white px-4 rounded-lg">
                    Create
                </button>
            </form>

            <div className="flex gap-2 flex-wrap">
                {tags.map(tag => (

                    <div className="flex items-center gap-2 bg-gray-200 mb-6 px-3 py-1 rounded-full">
                        <span>#{tag.name}</span>

                        <button onClick={() => remove(tag.id)} className="text-red-600 cursor-pointer hover:text-red-800">
                            x
                        </button>

                    </div>
                ))}
            </div>
        </div>
    )
}
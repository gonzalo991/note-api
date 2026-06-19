import { create } from "zustand";
import type { Tag } from "../types/tag";


interface TagsState {
    tags: Tag[];
    setTags: (tags: Tag[]) => void;
    addTag: (tag: Tag) => void;
    removeTag: (id: string) => void;
}

export const useTagsStore =
    create<TagsState>((set) => ({
        tags: [],

        setTags: (tags) =>
            set({
                tags
            }),

        addTag: (tag) =>
            set(state => ({
                tags: [
                    ...state.tags,
                    tag
                ]
            })),

        removeTag: (id) => set(state => ({
            tags: state.tags.filter(tag =>
                tag.id !== id
            )
        }))
    }))
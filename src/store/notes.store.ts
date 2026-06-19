import { create } from "zustand";
import type { Note } from "../types/note";
type NoteFilter = "all" | "active" | "archived";
interface NotesState {
    notes: Note[];
    filter: NoteFilter;
    selectedTag: string | null;
    loading: boolean,

    setNotes: (notes: Note[]) => void;
    setFilter: (filter: NoteFilter) => void;
    setSelectedTag: (id: string | null) => void;
    setLoading: (value: boolean) => void;
    addNote: (note: Note) => void;
    removeNote: (id: string) => void;
    updateNote: (note: Note) => void;
}

export const useNotesStore =
    create<NotesState>((set) => ({
        notes: [],
        filter: "all" as NoteFilter,
        selectedTag: null,
        loading: false,

        setFilter: (filter: NoteFilter) =>
            set({ filter }),

        setSelectedTag(id) {
            set({
                selectedTag: id
            })
        },

        setNotes: (notes) =>
            set({
                notes
            }),

        setLoading(value) {
            set({
                loading: value
            })
        },

        addNote: (note) =>
            set(state => ({

                notes: [
                    ...state.notes,
                    note
                ]

            })),

        removeNote: (id) =>
            set(state => ({

                notes:
                    state.notes.filter(
                        n => n.id !== id
                    )

            })),

        updateNote: (note) =>
            set(state => ({

                notes:
                    state.notes.map(
                        n => n.id === note.id
                            ? note
                            : n
                    )

            }))
    }))
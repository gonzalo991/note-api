import type { Tag } from "./tag";

export interface Note {
    id: string;
    title: string;
    content: string;
    archived: boolean;
    active: boolean;
    userId: string;
    tags: Tag[];
}
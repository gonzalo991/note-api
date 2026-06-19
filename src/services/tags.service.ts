import { api } from "./api";

export const tagsService = {

    async getAll() {
        const response = await api.get("/api/tags");

        return response.data;
    },

    async create(data: { name: string }) {
        const res = await api.post("/api/tags", data);

        return res.data;
    },

    async addToNote(noteId:string, tagId:string){
        const response = await api.post(`/api/notes/${noteId}/tags/${tagId}`);

        return response.data;
    },

    async removeFromNote(noteId:string, tagId:string){
        const response = await api.delete(`/api/notes/${noteId}/tags/${tagId}`);

        return response.data;
    },

    async delete(id: string){
        const response = await api.delete(`/api/tags/${id}`);

        return response.data;
    }
}
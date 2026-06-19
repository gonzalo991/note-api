import { api } from "./api"

export const notesService = {
    async getMyNotes() {
        const response = await api.get("/api/notes");

        return response.data;
    },

    async create(data: { title: string, content: string }) {
        const response = await api.post("/api/notes", data);

        return response.data;
    },

    async update(id: string, data: any) {
        const response = await api.patch(`/api/notes/${id}`, data);

        return response.data;
    },

    async remove(id:string){
        await api.delete(`/api/notes/${id}`);
    },

    async toggleArchive(id:string){
        const response = await api.patch(`/api/notes/${id}/archive`);

        return response.data;
    }
}
import axios from 'axios';
import type { AxiosInstance } from 'axios';
import type { NewNote, Note, NoteTag } from '@/types/note';

export type Category = {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
};

interface FetchNotesParams {
  search?: string;
  tag?: NoteTag;
  page?: number;
}

interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

const api: AxiosInstance = axios.create({
  baseURL: 'https://notehub-public.goit.study/api',
  headers: {
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
  },
});

const PER_PAGE = 12;

export async function fetchNotes(params?: FetchNotesParams): Promise<FetchNotesResponse> {
  const response = await api.get<FetchNotesResponse>('/notes', {
    params: {
      search: '',
      page: 1,
      ...params,
      perPage: PER_PAGE,
    },
  });
  return response.data;
}

export const fetchNoteById = async (id: string) => {
  const res = await api.get<Note>(`/notes/${id}`);
  return res.data;
};

export async function createNote(body: NewNote): Promise<Note> {
  const response = await api.post<Note>('/notes', body);
  return response.data;
}

export async function deleteNote(id: string): Promise<Note> {
  const response = await api.delete<Note>(`/notes/${id}`);
  return response.data;
}

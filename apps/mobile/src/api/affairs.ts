import { api } from './client';

export type Affair = { id: number; title: string; content: string; topic: string | null; subtopic: string | null; date: string };

export const listAffairs = () => api<Affair[]>('/current-affairs/');
export const getAffair = (id: string) => api<Affair>(`/current-affairs/${id}`);

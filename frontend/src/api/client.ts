import axios from 'axios';
import type { AcademyEvent, GalleryMediaItem } from '../types';

const ADMIN_TOKEN_KEY = 'meyham_admin_token';

const fallbackBaseUrl =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? 'http://localhost:5635'
    : '';

export const API_BASE_URL = (import.meta.env.VITE_API_URL || fallbackBaseUrl).replace(/\/$/, '');

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

apiClient.interceptors.request.use((config) => {
  const token = getAdminToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function getAdminToken(): string | null {
  return localStorage.getItem(ADMIN_TOKEN_KEY);
}

export function setAdminToken(token: string): void {
  localStorage.setItem(ADMIN_TOKEN_KEY, token);
}

export function clearAdminToken(): void {
  localStorage.removeItem(ADMIN_TOKEN_KEY);
}

/**
 * Resolves uploaded backend paths (/uploads/...) against API_BASE_URL while leaving static frontend paths (/images/...) untouched.
 */
export function resolveMediaUrl(url: string): string {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  if (url.startsWith('/uploads/')) {
    return `${API_BASE_URL}${url}`;
  }
  return url;
}

export async function loginAdmin(username: string, password: string) {
  const response = await apiClient.post<{ token: string; user: { username: string; role: string } }>(
    '/api/auth/login',
    { username, password }
  );
  return response.data;
}

export async function verifyAdminSession() {
  const response = await apiClient.get<{ valid: boolean; user: { username: string; role: string } }>(
    '/api/auth/verify'
  );
  return response.data;
}

export async function fetchGalleryItems(): Promise<GalleryMediaItem[]> {
  const response = await apiClient.get<GalleryMediaItem[]>('/api/gallery');
  return response.data;
}

export async function createGalleryItem(formData: FormData): Promise<GalleryMediaItem> {
  const response = await apiClient.post<GalleryMediaItem>('/api/gallery', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
}

export async function updateGalleryItem(id: string, formData: FormData): Promise<GalleryMediaItem> {
  const response = await apiClient.put<GalleryMediaItem>(`/api/gallery/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
}

export async function deleteGalleryItem(id: string): Promise<void> {
  await apiClient.delete(`/api/gallery/${id}`);
}

export async function fetchEvents(): Promise<AcademyEvent[]> {
  const response = await apiClient.get<AcademyEvent[]>('/api/events');
  return response.data;
}

export async function createEventItem(formData: FormData): Promise<AcademyEvent> {
  const response = await apiClient.post<AcademyEvent>('/api/events', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
}

export async function updateEventItem(id: string, formData: FormData): Promise<AcademyEvent> {
  const response = await apiClient.put<AcademyEvent>(`/api/events/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
}

export async function deleteEventItem(id: string): Promise<void> {
  await apiClient.delete(`/api/events/${id}`);
}

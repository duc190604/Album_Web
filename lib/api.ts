import { Album, AlbumWithUser, Photo, User } from './type';
const API_BASE = 'https://jsonplaceholder.typicode.com';

export async function fetchUsers(): Promise<User[]> {
  const response = await fetch(`${API_BASE}/users`);
  if (!response.ok) throw new Error('Failed to fetch users');
  return response.json();
}

export async function fetchAlbums(page: number, pageSize: number): Promise<Album[]> {
  const response = await fetch(`${API_BASE}/albums?_page=${page}&_limit=${pageSize}`);
  if (!response.ok) throw new Error('Failed to fetch albums');
  return response.json();
}

export async function fetchUserById(id: number): Promise<User> {
  const response = await fetch(`${API_BASE}/users/${id}`);
  if (!response.ok) throw new Error('Failed to fetch user');
  return response.json();
}

export async function fetchAlbumWithUserById(id: string): Promise<AlbumWithUser> {
  const response = await fetch(`${API_BASE}/albums/${id}`);
  if (!response.ok) throw new Error('Failed to fetch album');
  const album = await response.json();
  const user = await fetchUserById(album.userId);
  return { ...album, user };
}

export async function fetchPhotosByAlbumId(id: string): Promise<Photo[]> {
  const response = await fetch(`${API_BASE}/photos?_end=10&_start=0&albumId=${id}`);
  if (!response.ok) throw new Error('Failed to fetch photos');
  return response.json();
}
export async function fetchAlbumsWithUsers(page: number, pageSize: number): Promise<AlbumWithUser[]> {
  const albumRes = await fetch(`${API_BASE}/albums?_page=${page}&_limit=${pageSize}`);
  if (!albumRes.ok) throw new Error('Failed to fetch albums');
  const albums = await albumRes.json();
  const userIds = [...new Set(albums.map((album: Album) => album.userId))];
  const userPromises = userIds.map(id =>
    fetch(`${API_BASE}/users/${id}`).then(res => res.json())
  );
  const users = await Promise.all(userPromises);
  const albumsWithUsers = albums.map((album: Album) => ({
    ...album,
    user: users.find(user => user.id === album.userId),
  }));
  return albumsWithUsers;
}

export async function fetchAlbumByUserId(userId: number): Promise<Album[]> {
  const response = await fetch(`${API_BASE}/albums?userId=${userId}`);
  if (!response.ok) throw new Error('Failed to fetch albums');
  return response.json();
}

export function avatarUrl(name: string) {
  const encoded = encodeURIComponent(name);
  return `https://ui-avatars.com/api/?name=${encoded}&background=random&bold=true`;
}
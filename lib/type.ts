export type User = {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
    website: string;
};

export type Album = {
    userId: number;
    id: number;
    title: string;
};
export type Photo = {
    albumId: number;
    id: number;
    title: string;
    url: string;
    thumbnailUrl: string;
};
export type AlbumWithUser = Album & { user: User };
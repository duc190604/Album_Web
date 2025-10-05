"use client"
import Link from "next/link";
import { MdArrowBack } from "react-icons/md";
import { useQuery } from '@tanstack/react-query';
import { avatarUrl, fetchAlbumByUserId, fetchUserById } from '@/lib/api';
import React from "react";
import LoadingCustom from "@/components/UI/LoadingCustom";
import TableAlbumsUser from "@/components/Users/TableAlbumsUser";
import { useRouter } from "next/navigation";
export default function UserDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = React.use(params);
    const router = useRouter();
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['user', id],
        queryFn: () => fetchUserById(Number(id)),
    })
    const { data: albums, isLoading: loadingAlbums, isError: isErrorAlbums, error: errorAlbums } = useQuery({
        queryKey: ['albums-user', id],
        queryFn: () => fetchAlbumByUserId(Number(id)),
    })

    if (isError) return <p>Error: {(error as Error).message}</p>

    return (
        <div>
            {/*navigation*/}
            <div className="flex items-center text-gray-600 leading-none mt-3 ml-2">
                <div className="inline-flex items-center h-6 px-2 rounded-sm hover:bg-gray-200 cursor-pointer">
                    <Link href="/users">Users</Link>
                </div>
                <span className="inline-flex items-center h-6 mr-2">/</span>
                <span className="inline-flex items-center h-6 text-black">Show</span>
            </div>
            {/*header*/}
            <div className="flex items-center mt-4 ml-4 mb-4">
                <button className="p-1 rounded hover:bg-gray-200 cursor-pointer" onClick={() => router.back()}>
                    <MdArrowBack size={22} className="text-gray-600 hover:bg-gray-200" />
                </button>
                <span className="ml-3 font-semibold text-lg text-black">Show User - {id}</span>
            </div>
            {/* list albums */}
            <div className="bg-white p-4 m-4 rounded-lg">
                <LoadingCustom loading={isLoading || loadingAlbums} />
                {!isLoading && !loadingAlbums && isErrorAlbums && <p>Error: {(errorAlbums as Error).message}</p>}
                {!isLoading && !loadingAlbums && (
                    <div className="m-2 border border-gray-200 p-8 rounded-lg">
                        {/* info user */}
                        <div className="flex border-b border-gray-200 pb-3 px-1">
                            <img className="inline-block w-8 h-8 rounded-full" alt={`avatar of ${data?.name}`} src={avatarUrl(data?.name || '')} />
                            <div className="flex-col ml-3 mt-1">
                                <p className="text-black font-semibold">{data?.name}</p>
                                <div className="mt-3">
                                    <a href={`mailto:${data?.email}`} className="text-blue-600 text-sm">{data?.email}</a>
                                </div>
                            </div>
                        </div>
                        <div className="mt-4">
                            <p className="text-lg font-semibold mb-4 text-black">Albums</p>
                            <TableAlbumsUser data={albums} loading={loadingAlbums} />
                        </div>
                    </div>)}
            </div>
        </div>
    );
}
"use client"
import Link from "next/link";
import { MdArrowBack } from "react-icons/md";
import { useQuery } from '@tanstack/react-query';
import { EyeOutlined } from "@ant-design/icons";
import { avatarUrl, fetchAlbumWithUserById, fetchPhotosByAlbumId } from '@/lib/api';
import React from "react";
import { Photo } from "@/lib/type";
import PreviewImages from "@/components/Albums/PreviewImgaes";
import LoadingCustom from "@/components/UI/LoadingCustom";
import { useRouter } from "next/navigation";
export default function AlbumDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = React.use(params);
    const router = useRouter();
    const [isPreviewOpen, setIsPreviewOpen] = React.useState(false);
    const [previewIndex, setPreviewIndex] = React.useState(0);
    const handleOpenPreview = (index: number) => {
        setPreviewIndex(index);
        setIsPreviewOpen(true);
    }
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['album', id],
        queryFn: () => fetchAlbumWithUserById(id),
    })
    const { data: photos, isLoading: loadingPhotos, isError: isErrorLoadingPhotos, error: errorLoadingPhotos } = useQuery({
        queryKey: ['photos', id],
        queryFn: () => fetchPhotosByAlbumId(id),
    })

    if (isError) return <p>Error: {(error as Error).message}</p>

    return (
        <div>
            {/*navigation*/}
            <div className="flex items-center text-gray-600 leading-none mt-3 ml-2">
                <div className="inline-flex items-center h-6 px-2 rounded-sm hover:bg-gray-200 cursor-pointer">
                    <Link href="/albums">Albums</Link>
                </div>
                <span className="inline-flex items-center h-6 mr-2">/</span>
                <span className="inline-flex items-center h-6 text-black">Show</span>
            </div>
            {/*header*/}
            <div className="flex items-center mt-4 ml-4 mb-4">
                <button className="p-1 rounded hover:bg-gray-200 cursor-pointer" onClick={() => router.back()}>
                    <MdArrowBack size={22} className="text-gray-600 hover:bg-gray-200" />
                </button>
                <span className="ml-3 font-semibold text-lg text-black">Show Album - {id}</span>
            </div>
            {/* album details */}
            <div className="bg-white p-4 m-4 rounded-lg">
                <LoadingCustom loading={isLoading || loadingPhotos} />
                {!isLoading && !loadingPhotos && isErrorLoadingPhotos && <p>Error: {(errorLoadingPhotos as Error).message}</p>}
                {!isLoading && !loadingPhotos && (
                    <div className="m-2 border border-gray-200 p-8 rounded-lg">
                        {/* info user */}
                        <div className="flex border-b border-gray-200 pb-3 px-1">
                            <img className="inline-block w-8 h-8 rounded-full" alt={`avatar of ${data?.user?.name}`} src={avatarUrl(data?.user?.name || '')} />
                            <div className="flex-col ml-3 mt-1">
                                <Link href={`/users/${data?.user?.id}`} className="text-blue-600">{data?.user?.name}</Link>
                                <div className="mt-3">
                                    <a href={`mailto:${data?.user?.email}`} className="text-blue-600 text-sm">{data?.user?.email}</a>
                                </div>
                            </div>
                        </div>
                        {/* list photo */}
                        <div className="mt-4">
                            <h2 className="text-2xl font-bold text-black mt-4 mb-2">{data?.title}</h2>
                            <div className=" grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-3 overflow-x-clip items-center">
                                {photos && photos.map((photo: Photo, index: number) => (
                                    <div className="relative cursor-pointer group border border-gray-100 " onClick={() => handleOpenPreview(index)} key={photo.id}>
                                        <img
                                            src={photo.thumbnailUrl}
                                            alt={photo.title}
                                            key={photo.id}
                                            title={photo.title}
                                            className="block w-full h-full object-cover aspect-square text-black text-sm rounded hover:opacity-80"
                                        />
                                        <div
                                            className="absolute inset-0 bg-black opacity-0 group-hover:opacity-60 transition-opacity duration-300
                                                flex items-center justify-center text-white">
                                            <div className="flex flex-col items-center justify-center gap-1">
                                                <EyeOutlined className="text-xl" />
                                                <p className="text-center text-sm">Preview</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {/* preview image */}
                            {isPreviewOpen && photos && (
                                <PreviewImages
                                    images={photos}
                                    initialIndex={previewIndex}
                                    onClose={() => setIsPreviewOpen(false)}
                                />
                            )}
                        </div>
                    </div>)}
            </div>
        </div>

    );
}
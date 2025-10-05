"use client";

import { use, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import TableAlbum from "@/components/Albums/TableAlbum";
import { fetchAlbumsWithUsers } from "@/lib/api";

type SP = { current?: string; pageSize?: string };

export default function AlbumsPage({
    searchParams,
}: {
    searchParams: Promise<SP>;
}) {
    const sp = use(searchParams);
    const router = useRouter()
    const page = Math.max(1, Number(sp.current ?? "1"));
    const pageSize = Math.max(1, Number(sp.pageSize ?? "10"));
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["albums", page, pageSize],
        queryFn: () => fetchAlbumsWithUsers(page, pageSize),
    });
    useEffect(() => {
        if (!sp.current || !sp.pageSize) {
            router.push(`?pageSize=${pageSize}&current=${page}`)
        }
    })
    if (isError) return <p>Error: {(error as Error).message}</p>;
    return (
        <div className="px-4 pt-4 h-full w-full">
            <TableAlbum
                data={data}
                page={page}
                pageSize={pageSize}
                loading={isLoading}
                total={100}
            />
        </div>
    );
}

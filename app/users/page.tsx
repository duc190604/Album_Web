"use client"
import { useQuery } from '@tanstack/react-query';
import { fetchUsers } from '@/lib/api';
import TableUser from '@/components/Users/TableUser';
export default function UsersPage() {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['users'],
        queryFn: () => fetchUsers(),
    })
    if (isError) return <p>Error: {(error as Error).message}</p>
    return (
        <div className='px-4 pt-4 h-full w-full'>
            <h1 className='text-2xl font-bold mb-4 text-black'>Users</h1>
            <TableUser data={data} loading={isLoading} />
        </div>
    );
}

import { Table,Button } from 'antd';
import { EyeOutlined } from '@ant-design/icons';
import type { TableProps } from 'antd';
import { useRouter } from 'next/navigation';
import { User } from '@/lib/type';
import { avatarUrl } from '@/lib/api';

type Props = {
    data: User[] | undefined,
    loading: boolean,
}
export default function TableUser(props: Props) {
    const router = useRouter();
    const columns: TableProps<User>['columns'] = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
        },
        {
            title: 'Avatar',
            key: 'avatar',
            render: (_, record) => (
                <img className="inline-block w-8 h-8 rounded-full" alt={`avatar of ${record?.name}`} src={avatarUrl(record?.name)} />
            ),
        },
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Email',
            key: 'email',
            render: (_, record) => (
                <div className="mt-3">
                    <a href={`mailto:${record?.email}`} className="text-blue-600 text-sm">{record?.email}</a>
                </div>
            ),
        },
        {
            title: 'Phone',
            key: 'phone',
            render: (_, record) => (
                <div className="mt-3">
                    <a href={`tel:${record?.phone}`} className="text-blue-600 text-sm">{record?.phone}</a>
                </div>
            ),
        },
        {
            title: 'Website',
            key: 'website',
            render: (_, record) => (
                <div className="mt-3">
                    <a href={`https://${record?.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 text-sm">{record?.website}</a>
                </div>
            ),
        },
        {
            title: 'Action',
            key: 'action',
            render: (_, record) => (
                <Button onClick={() => router.push(`/users/${record.id}`)} icon={<EyeOutlined />}>Show</Button>
            ),
        },
    ];
    return (
        <Table
            className='pb-6'
            columns={columns}
            dataSource={props.data || []}
            loading={props.loading}
            pagination={false}
            rowKey="id"
        />
    );
}

"use client"
import { Table, Button} from 'antd';
import { EyeOutlined } from '@ant-design/icons';
import type { TableProps } from 'antd';
import { useRouter } from 'next/navigation';
import { AlbumWithUser } from '@/lib/type';
import { avatarUrl } from '@/lib/api';
import Link from 'next/link';


type Props = {
  data: AlbumWithUser[] | undefined,
  page?: number,
  pageSize?: number,
  loading: boolean,
  total?: number,
}
export default function TableAlbum(props: Props) {
  const router = useRouter();
  const columns: TableProps<AlbumWithUser>['columns'] = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'User ID',
      key: 'userId',
      render: (_, record) => (
        <Link href={`/users/${record.userId}`}>
          <img className="inline-block w-8 h-8 rounded-full" alt={`avatar of ${record.user?.name}`} src={avatarUrl(record.user?.name)} />
          <span className="ml-2 text-blue-500">{record.user?.name}</span>
        </Link>
      ),
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Button onClick={() => router.push(`/albums/${record.id}`)} icon={<EyeOutlined />}>Show</Button>
      ),
    },
  ];
  const handleChange = (page: number, pageSize: number) => {
    router.push(`?pageSize=${pageSize}&current=${page}`)
  }

  return (
    <Table
      columns={columns}
      dataSource={props.data || []}
      loading={props.loading}
      pagination={{
        current: props.page,
        pageSize: props.pageSize,
        total: props.total,
        showSizeChanger: true,
        pageSizeOptions: ['10', '20', '50', '100'],
        showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
        onChange: (page, pageSize) => {
          handleChange(page, pageSize);
        },
      }}
      rowKey="id"
    />
  );
}

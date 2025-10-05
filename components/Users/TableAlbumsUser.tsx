
import { Table, Button } from 'antd';
import { EyeOutlined } from '@ant-design/icons';
import type { TableProps } from 'antd';
import { useRouter } from 'next/navigation';
import { Album} from '@/lib/type';

type Props = {
  data: Album[] | undefined,
  loading: boolean,
}
export default function TableAlbumsUser(props: Props) {
  const router = useRouter();
  const columns: TableProps<Album>['columns'] = [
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
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Button onClick={() => router.push(`/albums/${record.id}`)} icon={<EyeOutlined />}>Show</Button>
      ),
    },
  ];
  return (
    <Table
      columns={columns}
      dataSource={props.data || []}
      loading={props.loading}
      pagination={false}
      rowKey="id"
    />
  );
}

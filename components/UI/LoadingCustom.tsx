import { Spin } from "antd";

interface Props {
  loading: boolean;
}

export default function LoadingCustom({ loading }: Props) {
  if (!loading) return null;
  return (
    <div className=" h-full w-full z-50 flex items-center justify-center bg-black/2">
      <Spin size="large" />
    </div>
  );
}

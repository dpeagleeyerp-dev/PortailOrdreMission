import Sidebar from "../Sidebar";
import Header from "../Header";
import Content from "../Content";

type Props = {
  children: React.ReactNode;
};

export default function AppShell({
  children,
}: Props) {
  return (
    <div className="flex min-h-screen bg-slate-100">

      <Sidebar />

      <div className="flex flex-1 flex-col">

        <Header />

        <Content>
          {children}
        </Content>

      </div>

    </div>
  );
}
import Sidebar from "../Sidebar";
import Header from "../Header";

type Props = {
  children: React.ReactNode;
};

export default function MainLayout({
  children,
}: Props) {
  return (
    <div
className="flex min-h-screen"
style={{
background:"#F4F8FD"
}}
>

      <Sidebar />

      <div className="ml-[250px] flex flex-1 flex-col">

        <Header />

        <main className="flex-1 overflow-y-auto p-10">

          {children}

        </main>

      </div>

    </div>
  );
}
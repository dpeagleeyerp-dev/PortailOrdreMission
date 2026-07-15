import Sidebar from "../Sidebar";

type Props = {
  children: React.ReactNode;
};

export default function MainLayout({
  children,
}: Props) {
  return (
    <div
      className="flex min-h-screen bg-[#F4F8FD]"
    >
      <Sidebar />

      <main
        className="
          flex-1
          overflow-y-auto
          px-10
          py-8
        "
      >
        <div
          className="
            mx-auto
            max-w-[1700px]
          "
        >

        {children}

        </div>

      </main>

    </div>

  );
}
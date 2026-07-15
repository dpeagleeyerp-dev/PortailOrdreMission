type Props = {
  children: React.ReactNode;
};

export default function Content({
  children,
}: Props) {
  return (
    <main className="mx-auto w-full max-w-[1700px] px-12 py-10">
      {children}
    </main>
  );
}
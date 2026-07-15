type Props = {
  children: React.ReactNode;
};

export default function WidgetContent({
  children,
}: Props) {
  return (
    <div>
      {children}
    </div>
  );
}
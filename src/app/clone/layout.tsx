
export default function CloneLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="w-full h-screen">
      {children}
    </main>
  );
}

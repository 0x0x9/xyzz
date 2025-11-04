
// This layout ensures the content takes up the full screen height
// without the standard Header and Footer, as the component is self-contained.
export default function MindLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="w-full h-screen bg-background">
      {children}
    </main>
  );
}

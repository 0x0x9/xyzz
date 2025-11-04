
// This layout is intentionally minimal to allow the client page to control the full viewport.
// Header and Footer are rendered within the client component if needed.

export default function FeaturesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main>
        {children}
    </main>
  );
}

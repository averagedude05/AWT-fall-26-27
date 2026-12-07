import Link from "next/link";

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main>
      <nav>
        <Link href="/registration">Home</Link>
        <Link href="/registration/courses">Courses</Link>
        <Link href="/registration/register/">Register</Link>
      </nav>
      {children}
    </main>
  );
}
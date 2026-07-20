import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">404 / Route not compiled</p>
      <h1>This page slipped out of the stack.</h1>
      <Link className="button button-dark" href="/">Return home</Link>
    </main>
  );
}

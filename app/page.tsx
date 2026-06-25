import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <Link href="/ssr">
        <h1>SSR</h1>
      </Link>
      <Link href="/csr">
        <h1>CSR</h1>
      </Link>
      <Link href="/ssg">
        <h1>SSG</h1>
      </Link>
      <Link href="/isr">
        <h1>ISR</h1>
      </Link>
    </div>
  );
}

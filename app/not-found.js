import Link from "next/link";

export default function NotFound() {
  return <section className="not-found fit-footer"><h1>This path has gone quiet.</h1><p>The page you were looking for is not here. Return to the retreat and continue exploring.</p><Link href="/" className="button button--light" prefetch={false}>Return home</Link></section>;
}

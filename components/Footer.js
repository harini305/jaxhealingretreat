import Link from "next/link";
import NextImage from "next/image";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <Link href="/" className="site-footer__brand" prefetch={false} aria-label="JAX Healing Retreat home">
          <NextImage src="/images/jax-logo.png" alt="" width="38" height="38" />
          <span>JAX Healing Retreat</span>
        </Link>
        <nav aria-label="Footer navigation">
          <Link href="/retreats" prefetch={false}>Retreats</Link>
          <Link href="/host" prefetch={false}>Host</Link>
          <Link href="/stay" prefetch={false}>Stay</Link>
          <Link href="/about" prefetch={false}>Our story</Link>
          <Link href="/contact" prefetch={false}>Contact</Link>
        </nav>
        <p>Bingin, Uluwatu, Bali</p>
      </div>
      <div className="site-footer__base">
        <span>© {new Date().getFullYear()} JAX Healing Retreat</span>
        <span>A space for healing, rest and transformation.</span>
      </div>
    </footer>
  );
}

import Link from "next/link";

export default function PageIntro({ title, text, action = "Plan your retreat", href = "/contact" }) {
  return (
    <section className="page-intro">
      <div className="page-intro__title"><h1>{title}</h1></div>
      <div className="page-intro__aside">
        <p>{text}</p>
        <Link className="button button--light" href={href} prefetch={false}>{action}</Link>
      </div>
    </section>
  );
}

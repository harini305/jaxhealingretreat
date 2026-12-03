import Link from "next/link";

export default function PageIntro({ title, text, action = "Plan your retreat", href = "/contact" }) {
  return (
    <section className="page-intro">
      <div className="page-intro__inner">
        <h1>{title}</h1>
        <p>{text}</p>
        <Link className="button button--dark" href={href} prefetch={false}>{action}</Link>
      </div>
    </section>
  );
}

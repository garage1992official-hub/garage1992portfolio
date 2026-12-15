import { ButtonLink } from "@/components/ButtonLink";

export const metadata = {
  title: "Page not found | Garage 1992",
};

export default function NotFound() {
  return (
    <section className="page-head grid" style={{ minHeight: "72svh" }}>
      <div style={{ gridColumn: "1 / -1" }}>
        <p className="label">Error 404</p>
        <h1 className="mt-sm">This page is not here</h1>
        <p className="lead mt-m">
          The page you asked for does not exist. Start again from the home page.
        </p>
        <div className="mt-l">
          <ButtonLink href="/">Return Home</ButtonLink>
        </div>
      </div>
    </section>
  );
}

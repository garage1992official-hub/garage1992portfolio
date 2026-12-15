import Link from "next/link";
import { navigation } from "@/lib/content";

export function SiteNav() {
  return (
    <footer className="site-nav">
      <nav aria-label="Site">
        <ul>
          {navigation.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <p className="fine">
        Garage 1992 · Pre-Owned Automobiles Est. 1992 ·{" "}
        <a
          href="https://www.linkedin.com/in/mohammed-reyaan-3a58aa375"
          target="_blank"
          rel="noreferrer"
          style={{ textDecoration: "underline" }}
        >
          Developed by Mohammed Reyaan
        </a>
      </p>
    </footer>
  );
}

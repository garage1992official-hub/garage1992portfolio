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
      <p className="fine">Garage 1992 · Pre-Owned Automobiles Est. 1992</p>
    </footer>
  );
}

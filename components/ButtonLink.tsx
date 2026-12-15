import Link from "next/link";

type ButtonLinkProps = {
  href: string;
  children: string;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
};

/**
 * Bordered button with the reference's letter-stagger hover:
 * each character rides up on hover with a small delay.
 */
export function ButtonLink({ href, children, className, external, ariaLabel }: ButtonLinkProps) {
  const content = (
    <span className="btn-label" aria-hidden="true">
      {children.split("").map((char, i) => (
        <span className="ch" style={{ transitionDelay: `${i * 0.02}s` }} key={i}>
          {char === " " ? "\u00a0" : char}
        </span>
      ))}
    </span>
  );

  if (external) {
    return (
      <a
        className={`btn${className ? ` ${className}` : ""}`}
        href={href}
        aria-label={ariaLabel ?? children}
        target="_blank"
        rel="noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <Link className={`btn${className ? ` ${className}` : ""}`} href={href} aria-label={ariaLabel ?? children}>
      {content}
    </Link>
  );
}

"use client";

import { ChatBubble, Menu, Xmark } from "iconoir-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const homeNavItems = [
  { href: "/", label: "Home" },
  { href: "/jurisdiction", label: "Industries" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/jurisdiction", label: "Industry" },
  { href: "/insights", label: "Insights" },
  { href: "/career", label: "Career" },
  { href: "#consultation", label: "Contact Us" }
];

const innerNavItems = [
  { href: "/", label: "Home" },
  { href: "/jurisdiction", label: "Industries" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/jurisdiction", label: "Industry" },
  { href: "/insights", label: "Insights" },
  { href: "/career", label: "Career" },
  { href: "/#consultation", label: "Contact Us" }
];

function Logo() {
  return (
    <Link href="/" className="logo-mark" aria-label="Bin Ghannam home">
      <Image
        src="/bin-ghannam-logo.png"
        width={150}
        height={150}
        alt="Bin Ghannam"
        priority
        className="logo-image"
      />
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";
  const usesInnerNav = pathname === "/about" || pathname.startsWith("/services");
  const navItems = isHome ? homeNavItems : usesInnerNav ? innerNavItems : innerNavItems;
  const consultationHref = isHome ? "#consultation" : "/#consultation";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);

    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return (
    <header className={`header${scrolled || open ? " is-scrolled" : ""}`}>
      <nav className="nav container" aria-label="Main navigation">
        <Logo />
        <div className="nav-links">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                className={active ? "active" : undefined}
                href={item.href}
                key={`${item.label}-${item.href}`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
        <Link href={consultationHref} className="outline-cta nav-consultation">
          Book Consultation <ChatBubble width={20} height={20} />
        </Link>
        <button
          className="mobile-menu-button"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <Xmark width={22} height={22} /> : <Menu width={22} height={22} />}
        </button>
      </nav>
      <div className={`mobile-panel${open ? " is-open" : ""}`}>
        {navItems.map((item) => (
          <Link href={item.href} key={`${item.label}-${item.href}`} onClick={() => setOpen(false)}>
            {item.label}
          </Link>
        ))}
        <Link className="mobile-consultation" href={consultationHref} onClick={() => setOpen(false)}>
          Book Consultation
        </Link>
      </div>
    </header>
  );
}

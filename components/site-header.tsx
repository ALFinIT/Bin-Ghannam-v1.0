"use client";

import { ChatBubble, Menu, NavArrowDown, Xmark } from "iconoir-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/industries", label: "Industries" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/jurisdiction", label: "Jurisdiction" },
  { href: "/insights", label: "Insights" },
  { href: "/career", label: "Career" },
  { href: "/contact", label: "Contact Us" }
];

const serviceDropdownItems = [
  { href: "/services/audit-assurance", label: "Audit" },
  { href: "/services/corporate-tax", label: "Corporate Tax" },
  { href: "/services/vat", label: "UAE VAT" },
  { href: "/services/aml", label: "AML" },
  { href: "/services/accounting", label: "Accounting" }
];

function isNavItemActive(pathname: string, item: { href: string; label: string }) {
  if (item.label === "Industries") {
    return pathname === "/industries" || pathname.startsWith("/industries/");
  }

  if (item.href.startsWith("#") || item.href.includes("#")) {
    return false;
  }

  if (item.href === "/") {
    return pathname === "/";
  }

  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function hrefToPath(href: string) {
  if (href.startsWith("#")) {
    return null;
  }

  return href.split("#")[0] || "/";
}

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
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pendingPath, setPendingPath] = useState<string | null>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const activePath = pendingPath ?? pathname;
  const isHome = pathname === "/";
  const consultationHref = isHome ? "#consultation" : "/#consultation";

  const handleNavClick = (href: string) => {
    const nextPath = hrefToPath(href);

    if (nextPath && nextPath !== pathname) {
      setPendingPath(nextPath);
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
    setPendingPath(null);
  }, [pathname]);

  useEffect(() => {
    const closeServices = (event: PointerEvent) => {
      if (!servicesRef.current?.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeServices);

    return () => document.removeEventListener("pointerdown", closeServices);
  }, []);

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
            const active = isNavItemActive(activePath, item);
            if (item.label === "Services") {
              return (
                <div
                  className={`nav-dropdown${servicesOpen ? " is-open" : ""}`}
                  key={`${item.label}-${item.href}`}
                  ref={servicesRef}
                >
                  <Link
                    className={`nav-link nav-dropdown-trigger${active ? " active" : ""}`}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    aria-expanded={servicesOpen}
                    onClick={(event) => {
                      event.preventDefault();
                      setServicesOpen((value) => !value);
                    }}
                  >
                    <span>{item.label}</span>
                    <NavArrowDown width={19} height={19} aria-hidden="true" />
                  </Link>
                  <div className="nav-dropdown-menu" aria-label="Services">
                    {serviceDropdownItems.map((service) => (
                      <Link
                        className={activePath === service.href ? "active" : undefined}
                        href={service.href}
                        key={service.href}
                        aria-current={activePath === service.href ? "page" : undefined}
                        onClick={() => {
                          handleNavClick(service.href);
                          setServicesOpen(false);
                        }}
                      >
                        {service.label}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }
            return (
              <Link
                className={`nav-link${active ? " active" : ""}`}
                href={item.href}
                key={`${item.label}-${item.href}`}
                aria-current={active ? "page" : undefined}
                onClick={() => handleNavClick(item.href)}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
        <Link
          href={consultationHref}
          className="outline-cta nav-consultation"
          onClick={() => handleNavClick(consultationHref)}
        >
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
        {navItems.map((item) => {
          if (item.label === "Services") {
            return (
              <div className="mobile-services" key={`${item.label}-${item.href}`}>
                <Link
                  href={item.href}
                  onClick={() => {
                    handleNavClick(item.href);
                    setOpen(false);
                  }}
                >
                  <span>{item.label}</span>
                  <NavArrowDown width={18} height={18} aria-hidden="true" />
                </Link>
                <div className="mobile-services-list">
                  {serviceDropdownItems.map((service) => (
                    <Link
                      href={service.href}
                      key={service.href}
                      onClick={() => {
                        handleNavClick(service.href);
                        setOpen(false);
                      }}
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              </div>
            );
          }

          return (
            <Link
              href={item.href}
              key={`${item.label}-${item.href}`}
              onClick={() => {
                handleNavClick(item.href);
                setOpen(false);
              }}
            >
              {item.label}
            </Link>
          );
        })}
        <Link
          className="mobile-consultation"
          href={consultationHref}
          onClick={() => {
            handleNavClick(consultationHref);
            setOpen(false);
          }}
        >
          Book Consultation
        </Link>
      </div>
    </header>
  );
}

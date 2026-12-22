"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

const navLinks = [
  { href: "/#experiencia", label: "Experiencia" },
  { href: "/#proyectos", label: "Proyectos" },
  { href: "/#tecnologias", label: "Tecnologías" },
  { href: "/#formacion", label: "Formación" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap site-header-inner">
        <Link className="brand" href="/#inicio" onClick={() => setOpen(false)}>
          Ariel Luna
        </Link>

        <nav
          aria-label="Navegación principal"
          className={`site-nav${open ? " is-open" : ""}`}
          id="primary-navigation"
        >
          {navLinks.map((link) => (
            <Link href={link.href} key={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link href="/#contacto" onClick={() => setOpen(false)}>Contacto</Link>
        </nav>

        <a className="btn btn-solid btn-sm" href={siteConfig.links.email}>
          Escribirme
        </a>

        <button
          aria-controls="primary-navigation"
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="menu-toggle"
          onClick={() => setOpen((current) => !current)}
          type="button"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}

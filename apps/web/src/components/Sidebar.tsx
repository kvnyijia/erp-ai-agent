"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/chat", label: "Chat" },
  { href: "/products", label: "Products" },
  { href: "/orders", label: "Orders" },
  { href: "/stock", label: "Stock" },
  { href: "/shipping", label: "Shipping" },
  { href: "/customers", label: "Customers" },
  { href: "/setting", label: "Setting" }
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="logo-wrap">
        <div className="logo-mark">EA</div>
        <div>
          <p className="eyebrow">ERP AI Agent</p>
          <h1 className="logo-text">Atlas ERP</h1>
        </div>
      </div>
      <nav className="nav-list" aria-label="Primary">
        {navItems.map((item) => {
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={active ? "nav-item nav-item-active" : "nav-item"}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};


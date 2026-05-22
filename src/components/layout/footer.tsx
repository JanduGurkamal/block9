import { Layers } from "lucide-react";
import Link from "next/link";
import { ComplianceStrip } from "@/components/trust/compliance-strip";
import { navLinks } from "@/lib/data";

const footerLinks = {
  Company: ["About", "Careers", "Blog", "Press"],
  Services: [
    "Development",
    "AI & Data",
    "IoT",
    "Consulting",
  ],
  Legal: ["Privacy", "Terms", "Security"],
};

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-foreground/[0.02]">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="#" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-foreground text-background">
                <Layers className="h-4 w-4" strokeWidth={2.5} />
              </div>
              <span className="text-lg font-semibold tracking-tight">
                Block<span className="text-muted">9</span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              Premium technology consultancy for enterprises building the
              next generation of software, AI, and connected systems.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-xs font-medium uppercase tracking-widest text-muted">
                  {title}
                </h4>
                <ul className="mt-4 space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <Link
                        href="#"
                        className="text-sm text-foreground/70 transition-colors hover:text-foreground"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-border pt-10">
          <ComplianceStrip variant="footer" />
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Block9 Technologies. All rights
            reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-muted transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { NexusLogo } from "../logo/nexus-logo";
import { Heart } from "lucide-react";

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <rect width="24" height="24" rx="4" fill="currentColor" />
      <text x="50%" y="55%" textAnchor="middle" fontSize={10} fill="#fff" fontFamily="Arial">GH</text>
    </svg>
  );
}

function TwitterIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <circle cx="12" cy="12" r="12" fill="currentColor" />
      <path d="M7 12c2-1 3-3 6-3 .5 0 1 0 1 0-1 2-3 3-5 3-1 0-2 0-2 0z" fill="#fff" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="3" fill="currentColor" />
      <rect x="6" y="9" width="2" height="7" fill="#fff" />
      <circle cx="7" cy="6" r="1" fill="#fff" />
      <path d="M11 9h2v1c.5-.8 1.7-1 2.5-1C17 9 18 10 18 12v4h-2v-4c0-1-.5-1.5-1.5-1.5C14 10.5 13 11 12.5 12v4h-2V9z" fill="#fff" />
    </svg>
  );
}

export function Footer() {
  const productLinks = [
    { label: "Overview", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "For Students", href: "#student-features" },
    { label: "For Developers", href: "#developer-features" },
  ];

  const resourceLinks = [
    { label: "Documentation", href: "#" },
    { label: "Subject Guides", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ];

  return (
    <footer className="bg-pearl/60 border-t border-border pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          
          {/* Logo & Intro Column */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <NexusLogo size="lg" />
            <p className="text-sm text-text-secondary max-w-sm font-light leading-relaxed">
              Your Everyday Learning & Productivity Companion. A gorgeous workspace designed for academics, programmers, and creators alike.
            </p>
            {/* Socials */}
            <div className="flex gap-4 items-center text-text-secondary mt-2">
              <a href="#" className="hover:text-rose transition-colors duration-200" aria-label="Github">
                <GithubIcon size={18} />
              </a>
              <a href="#" className="hover:text-rose transition-colors duration-200" aria-label="Twitter">
                <TwitterIcon size={18} />
              </a>
              <a href="#" className="hover:text-rose transition-colors duration-200" aria-label="Linkedin">
                <LinkedinIcon size={18} />
              </a>
            </div>
          </div>

          {/* Links Column 1: Product */}
          <div className="md:col-span-3">
            <h4 className="font-heading font-bold text-sm text-text tracking-wider uppercase mb-5">
              Product
            </h4>
            <ul className="flex flex-col gap-3.5">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-text hover:underline transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 2: Resources */}
          <div className="md:col-span-4">
            <h4 className="font-heading font-bold text-sm text-text tracking-wider uppercase mb-5">
              Resources & Legal
            </h4>
            <ul className="flex flex-col gap-3.5">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-text hover:underline transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom copyright section */}
        <div className="border-t border-border/80 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-text-secondary font-medium">
          <div>
            © {new Date().getFullYear()} Nexus. All rights reserved. Persistent local storage context.
          </div>
          <div className="flex items-center gap-1">
            Made with <Heart size={10} className="text-rose fill-rose" /> for premium workspace design.
          </div>
        </div>

      </div>
    </footer>
  );
}

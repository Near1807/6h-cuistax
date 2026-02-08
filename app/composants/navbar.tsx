"use client";
import React, { useState } from "react";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export function NavLink(props: NavLinkProps) {
  return (
    <li>
      <a
        className={`text-white hover:text-gray-300 transition-colors duration-200 ${props.className}`}
        href={props.href}
      >
        {props.children}
      </a>
    </li>
  );
}

export default function NavBar() {
  return (
    <nav className="bg-gray-900 shadow-md">
      <div className="flex flex-row p-4 justify-between px-6 md:px-10">
        <ul className="flex flex-row space-x-6 md:space-x-10">
          <NavLink href="/">Accueil</NavLink>
        </ul>
      </div>
    </nav>
  );
}

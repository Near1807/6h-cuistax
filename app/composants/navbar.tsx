"use client";
import React, { useState } from "react";
type NavLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export function NavLink(props: NavLinkProps) {
  return (
    <li className="bg-black text-blue-50">
      <a className={`${props.className}`} href={props.href}>
        {props.children}
      </a>
    </li>
  );
}

export default function NavBar() {
  return (
    <nav className="bg-black">
      <div className="flex flex-row p-4 justify-between px-10">
        <ul className="flex flex-row space-x-10 grid-cols-1">
          <NavLink href="/">Home</NavLink>
        </ul>
      </div>
    </nav>
  );
}

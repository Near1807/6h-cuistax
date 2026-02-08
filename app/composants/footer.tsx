"use client";
import React, { useState } from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 shadow-md mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 p-6 px-6 md:px-10 text-gray-300 text-sm">
        <div className="flex flex-col gap-2">
          <p className="text-gray-400 text-xs mb-1">
            Contact des responsables si nécessaire :
          </p>
          <div className="flex flex-col md:flex-row gap-4 md:gap-8">
            <a
              href="mailto:6hcuistax@8rp.be"
              className="hover:text-white transition-colors duration-200 flex items-center gap-2"
            >
              <span>✉️</span>
              <span>6hcuistax@8rp.be</span>
            </a>
          </div>
        </div>
        <div className="text-gray-400 text-xs">© 2026 Gestion Créneaux</div>
      </div>
    </footer>
  );
}

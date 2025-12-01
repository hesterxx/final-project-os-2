import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { FaFacebookF, FaGithub, FaTiktok } from "react-icons/fa";

const navMenu = [
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/fcfs", label: "CPU Scheduling" },
  { href: "/resume", label: "Resume" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = location.pathname === "/";

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled 
          ? "bg-[#1a0f0f]/95 backdrop-blur-xl border-[#6a3a3a] shadow-lg shadow-[#DC143C]/10" 
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between py-6 px-6 lg:px-8">
        {/* Logo */}
        <div className="flex-shrink-0">
          <Link
            to="/"
            className={`rounded-xl px-5 py-2.5 text-lg font-bold tracking-tighter transition-all duration-300 ${
              isHome
                ? "bg-gradient-to-r from-[#DC143C] to-[#B01030] text-[#fef5f5] shadow-lg shadow-[#DC143C]/30"
                : "text-[#fef5f5] hover:text-[#DC143C]"
            }`}
          >
            Portfolio
          </Link>
        </div>

        <nav
          className="hidden flex-1 justify-end gap-2 px-8 text-sm font-medium tracking-wide text-[#c9a9a9] md:flex"
        >
          {navMenu.map((link) => {
            const active = location.pathname === link.href;
            return (
              <Link
                to={link.href}
                key={link.href}
                className={`group relative rounded-lg px-4 py-2.5 transition-all duration-300 ${
                  active
                    ? "text-[#DC143C] border border-[#DC143C] bg-[#DC143C]/5"
                    : "text-[#c9a9a9] hover:text-[#fef5f5] hover:border-[#6a3a3a] border border-transparent"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-[#DC143C] to-[#E63946]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Button
            onClick={() => setSheetOpen(true)}
            className="rounded-lg border border-[#E63946] bg-gradient-to-r from-[#E63946] to-[#DC143C] px-5 py-2.5 text-sm font-bold text-[#fef5f5] shadow-lg shadow-[#E63946]/30 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#E63946]/40"
          >
            Contact
          </Button>
        </div>

        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg border border-[#6a3a3a] p-2.5 text-[#fef5f5] transition-all duration-300 hover:border-[#DC143C] hover:bg-[#6a3a3a]"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="space-y-3 border-t border-[#6a3a3a] bg-[#1a0f0f]/95 backdrop-blur-xl px-6 py-5 md:hidden">
          {navMenu.map((link) => {
            const active = location.pathname === link.href;
            return (
              <Link
                key={link.href}
                to={link.href}
                className={`block rounded-lg border px-4 py-3 text-sm transition-all duration-300 ${
                  active
                    ? "border-[#DC143C] bg-[#DC143C]/10 text-[#DC143C]"
                    : "border-[#6a3a3a] text-[#c9a9a9] hover:border-[#DC143C]/50 hover:text-[#fef5f5]"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
          <Button
            onClick={() => {
              setSheetOpen(true);
              setIsOpen(false);
            }}
            className="w-full rounded-lg border border-[#E63946] bg-gradient-to-r from-[#E63946] to-[#DC143C] py-3 text-sm font-bold text-[#fef5f5]"
          >
            Contact
          </Button>
        </div>
      )}

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent
          side="right"
          className="border-l border-[#6a3a3a] bg-[#1a0f0f]/98 text-[#fef5f5] backdrop-blur-xl"
        >
          <SheetHeader>
            <SheetTitle className="mt-8 px-4 text-2xl text-[#fef5f5]">
              Contact Me
            </SheetTitle>
          </SheetHeader>
          <div className="px-6 pb-10 pt-4 text-sm text-[#c9a9a9]">
            <p className="text-[#c9a9a9]">Available for projects. Response within 24h.</p>
            <div className="mt-6 space-y-4 rounded-2xl border border-[#6a3a3a] bg-[#3c1414] p-6">
              <div className="flex items-center gap-3 text-[#fef5f5]">
                <MdEmail className="text-[#DC143C]" size={20} />
                <span>Johnhester.ferrer@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 text-[#fef5f5]">
                <MdPhone className="text-[#DC143C]" size={20} />
                <span>+63 945 143 5085</span>
              </div>
              <div className="flex items-center gap-3 text-[#fef5f5]">
                <MdLocationOn className="text-[#DC143C]" size={20} />
                <span>Bangbang, Cordova, Cebu, Philippines</span>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-[#6a3a3a] bg-[#3c1414] p-6">
              <h4 className="mb-4 text-base text-[#fef5f5]">Connect</h4>
              <div className="flex gap-3">
                <a
                  href="https://www.facebook.com/Johnhester.ferrer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#6a3a3a] bg-[#3c1414] text-[#fef5f5] transition-all duration-300 hover:border-[#DC143C] hover:bg-[#6a3a3a] hover:scale-110"
                >
                  <FaFacebookF />
                </a>
                <a
                  href="https://github.com/hesterxx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#6a3a3a] bg-[#3c1414] text-[#fef5f5] transition-all duration-300 hover:border-[#DC143C] hover:bg-[#6a3a3a] hover:scale-110"
                >
                  <FaGithub />
                </a>
                <a
                  href="https://www.tiktok.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#6a3a3a] bg-[#3c1414] text-[#fef5f5] transition-all duration-300 hover:border-[#DC143C] hover:bg-[#6a3a3a] hover:scale-110"
                >
                  <FaTiktok />
                </a>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
};

export default Header;

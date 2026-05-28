import { Download, Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Stack", href: "#stack" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Contacto", href: "#contacto" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#inicio" className="flex items-center gap-3" onClick={closeMenu}>
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#253746] text-sm font-black text-white shadow-sm">
            WB
          </div>

          <div className="leading-tight">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#253746]">
              Walter Barrios
            </p>
            <p className="text-xs font-medium text-muted-foreground">
              Analista Programador
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Button key={item.href} variant="ghost" size="sm" asChild>
              <a href={item.href}>{item.label}</a>
            </Button>
          ))}
        </div>

        <div className="hidden lg:block">
          <Button asChild className="bg-[#0957C3] font-bold hover:bg-[#0746a0] text-white">
            <a href="/CV_Walter_Barrios_Premium_Moderno.pdf" download>
              <Download className="mr-2 h-4 w-4" />
              Descargar CV
            </a>
          </Button>
        </div>

        <div className="lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Abrir menú">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>

            <SheetContent side="right" className="w-[300px]">
              <SheetHeader>
                <SheetTitle className="text-left text-[#253746]">
                  Walter Barrios
                </SheetTitle>
              </SheetHeader>

              <Separator className="my-5" />

              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <Button
                    key={item.href}
                    variant="ghost"
                    className="justify-start"
                    asChild
                  >
                    <a href={item.href} onClick={closeMenu}>
                      {item.label}
                    </a>
                  </Button>
                ))}

                <Separator className="my-3" />

                <Button
                  asChild
                  className="bg-[#0957C3] font-bold hover:bg-[#0746a0]"
                >
                  <a
                    href="/CV_Walter_Barrios_Premium_Moderno.pdf"
                    download
                    onClick={closeMenu}
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Descargar CV
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
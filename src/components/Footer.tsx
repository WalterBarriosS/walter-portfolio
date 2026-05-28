import { Code2 } from "lucide-react";

import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="bg-slate-50 px-6 py-8">
      <div className="mx-auto max-w-6xl">
        <Separator className="mb-8" />

        <div className="flex flex-col gap-4 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Walter Alexander Barrios Silva. Todos
            los derechos reservados.
          </p>

          <p className="inline-flex items-center gap-2">
            <Code2 size={16} className="text-[#0957C3]" />
            Portafolio desarrollado con React, TypeScript, Tailwind CSS y
            shadcn/ui.
          </p>
        </div>
      </div>
    </footer>
  );
}
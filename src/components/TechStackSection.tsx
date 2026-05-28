import {
  Bot,
  Braces,
  Cloud,
  Code2,
  Database,
  Layers3,
  MonitorSmartphone,
  ServerCog,
} from "lucide-react";
import { motion } from "framer-motion";

import { technologies } from "../data/technologies";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const groupIcons = {
  Backend: ServerCog,
  Frontend: Code2,
  Mobile: MonitorSmartphone,
  "Bases de datos": Database,
  Integraciones: Braces,
  "Automatización & DevOps": Bot,
};

export function TechStackSection() {
  return (
    <section id="stack" className="bg-slate-50 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <Badge
            variant="outline"
            className="rounded-full border-[#0957C3]/20 px-4 py-2 text-sm font-bold uppercase tracking-[0.25em] text-[#0957C3]"
          >
            Stack tecnológico
          </Badge>

          <h2 className="mt-5 text-3xl font-black tracking-tight text-[#253746] md:text-5xl">
            Tecnologías para construir, integrar y automatizar.
          </h2>

          <p className="mt-5 text-base leading-8 text-muted-foreground">
            Trabajo con herramientas orientadas al desarrollo de soluciones
            empresariales: backend, frontend, mobile, bases de datos,
            integraciones y automatización de procesos.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {technologies.map((group, index) => {
            const Icon =
              groupIcons[group.title as keyof typeof groupIcons] ?? Layers3;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Card className="group h-full rounded-3xl border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#0957C3]/30 hover:shadow-xl hover:shadow-slate-200">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#253746] text-white transition group-hover:bg-[#0957C3]">
                        <Icon size={24} />
                      </div>

                      <div>
                        <h3 className="text-xl font-black text-[#253746]">
                          {group.title}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {group.items.length} tecnologías
                        </p>
                      </div>
                    </div>

                    <Separator className="my-5" />

                    <div className="flex flex-wrap gap-3">
                      {group.items.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-[#0957C3]/10 hover:text-[#0957C3]"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <Card className="mt-10 overflow-hidden rounded-3xl border-0 bg-[#253746] text-white shadow-xl shadow-slate-300">
          <CardContent className="p-8">
            <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-center">
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                  <Cloud size={24} />
                </div>

                <h3 className="mt-4 text-2xl font-black">
                  Enfoque práctico y empresarial
                </h3>
              </div>

              <p className="text-base leading-8 text-white/75">
                La tecnología del portafolio está orientada a resolver problemas
                reales: integración entre sistemas, automatización de tareas,
                trazabilidad operativa, consulta de datos, APIs empresariales y
                aplicaciones internas para usuarios de negocio.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
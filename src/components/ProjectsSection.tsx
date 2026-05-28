import {
  ArrowUpRight,
  BadgeCheck,
  Bot,
  BriefcaseBusiness,
  CreditCard,
  DatabaseZap,
  FileCode2,
  Gauge,
  Layers3,
  TicketCheck,
} from "lucide-react";
import { motion } from "framer-motion";

import { projects } from "../data/projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const projectIcons = {
  "Sistema de Tickets": TicketCheck,
  "Sistema de Cobranzas": CreditCard,
  "SmartPricing / Relevo de precios": Gauge,
  "RPA Promart integrado con SAP B1": Bot,
  "Automatización Tipo de Cambio": DatabaseZap,
  "APIs empresariales": FileCode2,
};

export function ProjectsSection() {
  return (
    <section id="proyectos" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end"
        >
          <div>
            <Badge
              variant="outline"
              className="rounded-full border-[#0957C3]/20 px-4 py-2 text-sm font-bold uppercase tracking-[0.25em] text-[#0957C3]"
            >
              Proyectos destacados
            </Badge>

            <h2 className="mt-5 text-3xl font-black tracking-tight text-[#253746] md:text-5xl">
              Soluciones reales para procesos empresariales.
            </h2>
          </div>

          <p className="text-base leading-8 text-muted-foreground">
            Estos proyectos reflejan experiencia en desarrollo, integración,
            automatización y mejora de procesos. El enfoque no está solo en la
            tecnología, sino en cómo cada solución aporta valor operativo al
            negocio.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => {
            const Icon =
              projectIcons[project.title as keyof typeof projectIcons] ??
              Layers3;

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Card className="group relative h-full overflow-hidden rounded-[2rem] border-slate-200 bg-slate-50 shadow-sm transition hover:-translate-y-1 hover:border-[#0957C3]/30 hover:bg-white hover:shadow-2xl hover:shadow-slate-200">
                  <div className="absolute right-0 top-0 h-32 w-32 rounded-bl-full bg-[#0957C3]/10 transition group-hover:bg-[#0957C3]/15" />

                  <CardContent className="relative p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#253746] text-white shadow-lg shadow-slate-300 transition group-hover:bg-[#0957C3]">
                        <Icon size={27} />
                      </div>

                      <Badge
                        variant="secondary"
                        className="rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wide text-slate-600 ring-1 ring-slate-200"
                      >
                        {project.category}
                      </Badge>
                    </div>

                    <h3 className="mt-6 text-2xl font-black text-[#253746]">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-muted-foreground">
                      {project.description}
                    </p>

                    <Card className="mt-5 rounded-2xl border-[#0957C3]/15 bg-white shadow-none">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <BadgeCheck
                            size={20}
                            className="mt-0.5 shrink-0 text-[#0957C3]"
                          />

                          <div>
                            <p className="text-sm font-black text-[#253746]">
                              Impacto
                            </p>
                            <p className="mt-1 text-sm leading-6 text-muted-foreground">
                              {project.impact}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-600 ring-1 ring-slate-200 hover:bg-[#0957C3]/10 hover:text-[#0957C3]"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <Separator className="my-6" />

                    <Button
                      variant="ghost"
                      className="h-auto p-0 font-bold text-[#0957C3] hover:bg-transparent hover:text-[#0746a0]"
                    >
                      Proyecto empresarial
                      <ArrowUpRight className="ml-2 h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <Card className="mt-10 overflow-hidden rounded-[2rem] border-0 bg-[#253746] text-white shadow-xl shadow-slate-300">
          <CardContent className="grid gap-6 p-8 md:grid-cols-[0.8fr_1.2fr] md:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                <BriefcaseBusiness size={26} />
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/60">
                  Diferencial
                </p>
                <h3 className="mt-1 text-2xl font-black">
                  Perfil técnico con visión de negocio
                </h3>
              </div>
            </div>

            <p className="text-base leading-8 text-white/75">
              La experiencia combina desarrollo de software, análisis de
              procesos, integración con sistemas empresariales y automatización
              operativa, permitiendo construir soluciones útiles y sostenibles
              para el negocio.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
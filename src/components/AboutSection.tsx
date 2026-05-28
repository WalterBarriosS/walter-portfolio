import {
  Building2,
  Code2,
  Cpu,
  Database,
  Layers3,
  Workflow,
} from "lucide-react";
import { motion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const highlights = [
  {
    icon: Building2,
    title: "Procesos empresariales",
    description:
      "Experiencia en soluciones para áreas operativas, comerciales, almacenes, cobranzas y soporte interno.",
  },
  {
    icon: Workflow,
    title: "Integraciones",
    description:
      "Conexión entre sistemas, APIs, bases de datos y plataformas corporativas como SAP Business One.",
  },
  {
    icon: Code2,
    title: "Desarrollo de software",
    description:
      "Construcción de aplicaciones web, APIs, automatizaciones y sistemas internos orientados al negocio.",
  },
  {
    icon: Database,
    title: "Datos y reportes",
    description:
      "Trabajo con SQL Server, PostgreSQL, SAP HANA, Firestore, consultas, reportes y estructuras de datos.",
  },
];

const focusAreas = [
  "SAP Business One",
  "APIs empresariales",
  "Automatización RPA",
  "Sistemas internos",
  "Integraciones",
  "Bases de datos",
];

export function AboutSection() {
  return (
    <section id="sobre-mi" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]"
        >
          <div>
            <Badge
              variant="outline"
              className="rounded-full border-[#0957C3]/20 px-4 py-2 text-sm font-bold uppercase tracking-[0.25em] text-[#0957C3]"
            >
              Sobre mí
            </Badge>

            <h2 className="mt-5 text-3xl font-black tracking-tight text-[#253746] md:text-5xl">
              Desarrollo soluciones que ayudan a operar mejor.
            </h2>

            <p className="mt-6 text-base leading-8 text-muted-foreground">
              Soy Bachiller en Ingeniería de Sistemas y Analista Programador con
              experiencia en implementación, integración y desarrollo de
              soluciones tecnológicas para entornos empresariales.
            </p>

            <p className="mt-4 text-base leading-8 text-muted-foreground">
              Mi enfoque está en construir sistemas útiles para el negocio:
              automatizar tareas, conectar plataformas, mejorar la trazabilidad
              de procesos y convertir necesidades operativas en soluciones
              digitales funcionales.
            </p>

            <Card className="mt-8 rounded-3xl border-slate-200 bg-slate-50 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#253746] text-white">
                    <Cpu size={24} />
                  </div>

                  <div>
                    <h3 className="text-lg font-black text-[#253746]">
                      Perfil orientado a tecnología + negocio
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-muted-foreground">
                      No solo desarrollo código: participo en el análisis,
                      implementación y mejora de procesos empresariales mediante
                      tecnología.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <Card
                    key={item.title}
                    className="group rounded-3xl border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#0957C3]/30 hover:shadow-xl hover:shadow-slate-200"
                  >
                    <CardContent className="p-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0957C3]/10 text-[#0957C3] transition group-hover:bg-[#0957C3] group-hover:text-white">
                        <Icon size={24} />
                      </div>

                      <h3 className="mt-5 text-lg font-black text-[#253746]">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-muted-foreground">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <Card className="mt-6 overflow-hidden rounded-3xl border-0 bg-[#253746] text-white shadow-xl shadow-slate-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
                    <Layers3 size={22} className="text-white/80" />
                  </div>

                  <div>
                    <h3 className="text-lg font-black">
                      Áreas de especialidad
                    </h3>
                    <p className="mt-1 text-sm text-white/60">
                      Enfoque principal de mi experiencia profesional
                    </p>
                  </div>
                </div>

                <Separator className="my-5 bg-white/10" />

                <div className="flex flex-wrap gap-3">
                  {focusAreas.map((area) => (
                    <Badge
                      key={area}
                      variant="secondary"
                      className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/15"
                    >
                      {area}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
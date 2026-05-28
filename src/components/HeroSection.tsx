import {
  ArrowDown,
  Download,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const specialties = [
  "SAP Business One",
  "APIs",
  "RPA",
  "React",
  ".NET",
  "Python",
];

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-background px-6 pb-20 pt-32 md:pb-28 md:pt-40"
    >
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-[#0957C3]/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#253746]/10 blur-3xl" />

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0957C3]/30 to-transparent" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.12fr_0.88fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Badge
            variant="outline"
            className="rounded-full border-[#0957C3]/20 bg-white px-4 py-2 text-sm font-semibold text-[#0957C3] shadow-sm"
          >
            <Sparkles className="mr-2 h-4 w-4" />
            Portafolio profesional
          </Badge>

          <h1 className="mt-6 max-w-4xl text-4xl font-black tracking-tight text-[#253746] md:text-6xl">
            Walter Alexander
            <span className="block text-[#0957C3]">Barrios Silva</span>
          </h1>

          <p className="mt-5 max-w-3xl text-xl font-semibold text-slate-700">
            Analista Programador especializado en soluciones empresariales,
            integraciones SAP Business One, APIs y automatización de procesos.
          </p>

          <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground">
            Desarrollo soluciones tecnológicas que conectan sistemas, optimizan
            operaciones y convierten procesos manuales en flujos digitales más
            eficientes, trazables y escalables.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-[#253746] font-bold shadow-lg shadow-slate-300 hover:bg-[#1c2b38] text-white"
            >
              <a href="#proyectos">
                Ver proyectos
                <ArrowDown className="ml-2 h-4 w-4" />
              </a>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="font-bold text-[#253746] hover:border-[#0957C3] hover:text-[#0957C3]"
            >
              <a href="/CV_Walter_Barrios_Premium_Moderno.pdf" download>
                Descargar CV
                <Download className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#0957C3]" />
              923 343 359
            </span>

            <span className="inline-flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#0957C3]" />
              w.barrios.silva@gmail.com
            </span>

            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#0957C3]" />
              Lima, Perú
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <Card className="relative overflow-hidden rounded-[2rem] border-slate-200 bg-white shadow-2xl shadow-slate-200">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#0957C3]/15 blur-2xl" />
            <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-[#253746]/15 blur-2xl" />

            <CardContent className="relative p-5">
              <div className="overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#253746] to-[#0957C3] p-6 text-white">
                <div className="absolute right-0 top-0 h-40 w-40 rounded-bl-full bg-white/10" />

                <div className="relative flex flex-col items-center text-center">
                  <div className="rounded-[2rem] bg-white/10 p-3 shadow-2xl shadow-black/20 backdrop-blur">
                    <img
                      src="/profile-walter.jpg"
                      alt="Walter Alexander Barrios Silva"
                      className="h-48 w-48 rounded-[1.5rem] object-cover ring-4 ring-white/20 md:h-56 md:w-56"
                    />
                  </div>

                  <h2 className="mt-6 text-3xl font-black">
                    Walter Barrios
                  </h2>

                  <p className="mt-2 text-sm font-semibold uppercase tracking-[0.25em] text-white/60">
                    Analista Programador
                  </p>

                  <p className="mt-5 max-w-sm text-sm leading-7 text-white/75">
                    Soluciones empresariales, integración de sistemas,
                    automatización de procesos y desarrollo de aplicaciones para
                    operaciones críticas.
                  </p>

                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    {specialties.map((item) => (
                      <Badge
                        key={item}
                        variant="secondary"
                        className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-white ring-1 ring-white/15 hover:bg-white/15"
                      >
                        {item}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-7 grid w-full grid-cols-3 gap-3">
                    <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                      <p className="text-2xl font-black">6+</p>
                      <p className="mt-1 text-xs font-medium text-white/65">
                        Proyectos
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                      <p className="text-2xl font-black">5+</p>
                      <p className="mt-1 text-xs font-medium text-white/65">
                        Áreas tech
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                      <p className="text-2xl font-black">2019</p>
                      <p className="mt-1 text-xs font-medium text-white/65">
                        Vistony
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
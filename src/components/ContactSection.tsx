import { Download, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function ContactSection() {
  return (
    <section id="contacto" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="overflow-hidden rounded-[2rem] border-0 bg-[#253746] text-white shadow-2xl shadow-slate-300">
            <CardContent className="grid gap-8 p-8 md:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <Badge
                  variant="secondary"
                  className="rounded-full bg-white/10 px-4 py-2 text-sm font-bold uppercase tracking-[0.25em] text-white hover:bg-white/15"
                >
                  Contacto
                </Badge>

                <h2 className="mt-5 text-3xl font-black tracking-tight md:text-5xl">
                  ¿Construimos una solución empresarial?
                </h2>

                <p className="mt-5 max-w-2xl text-base leading-8 text-white/75">
                  Estoy abierto a participar en proyectos de desarrollo,
                  integraciones, automatización, APIs, sistemas internos y mejora
                  de procesos tecnológicos para empresas.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button
                    asChild
                    size="lg"
                    variant="secondary"
                    className="font-bold text-[#253746]"
                  >
                    <a href="mailto:w.barrios.silva@gmail.com">
                      Enviar correo
                      <Send className="ml-2 h-4 w-4" />
                    </a>
                  </Button>

                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-white/20 bg-white/10 font-bold text-white hover:bg-white/15 hover:text-white"
                  >
                    <a href="/CV_Walter_Barrios_Premium_Moderno.pdf" download>
                      Descargar CV
                      <Download className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>

              <Card className="rounded-[1.5rem] border-white/10 bg-white/10 text-white shadow-none backdrop-blur">
                <CardContent className="p-6">
                  <h3 className="text-xl font-black">
                    Información de contacto
                  </h3>

                  <Separator className="my-5 bg-white/10" />

                  <div className="space-y-4">
                    <a
                      href="tel:+51923343359"
                      className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 transition hover:bg-white/15"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#253746]">
                        <Phone size={20} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-white/60">
                          Teléfono
                        </p>
                        <p className="font-bold text-white">923 343 359</p>
                      </div>
                    </a>

                    <a
                      href="mailto:w.barrios.silva@gmail.com"
                      className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 transition hover:bg-white/15"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#253746]">
                        <Mail size={20} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-white/60">
                          Correo
                        </p>
                        <p className="break-all font-bold text-white">
                          w.barrios.silva@gmail.com
                        </p>
                      </div>
                    </a>

                    <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#253746]">
                        <MapPin size={20} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-white/60">
                          Ubicación
                        </p>
                        <p className="font-bold text-white">Lima, Perú</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
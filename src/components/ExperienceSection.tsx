import { Briefcase, CalendarDays, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

import { experience } from "../data/experience";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function ExperienceSection() {
  return (
    <section id="experiencia" className="bg-slate-50 px-6 py-20">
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
            Experiencia profesional
          </Badge>

          <h2 className="mt-5 text-3xl font-black tracking-tight text-[#253746] md:text-5xl">
            Trayectoria orientada a tecnología, negocio e integración.
          </h2>

          <p className="mt-5 text-base leading-8 text-muted-foreground">
            Experiencia participando en áreas de sistemas, desarrollo,
            implementación de soluciones empresariales, soporte tecnológico y
            automatización de procesos internos.
          </p>
        </motion.div>

        <div className="relative mt-14">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-border md:block" />

          <div className="space-y-8">
            {experience.map((item, index) => (
              <motion.article
                key={`${item.company}-${item.role}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="relative grid gap-5 md:grid-cols-[3rem_1fr]"
              >
                <div className="relative hidden md:block">
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#253746] text-white shadow-lg shadow-slate-300">
                    <Briefcase size={22} />
                  </div>
                </div>

                <Card className="rounded-[2rem] border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#0957C3]/30 hover:shadow-xl hover:shadow-slate-200">
                  <CardContent className="p-6">
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div>
                        <h3 className="text-2xl font-black text-[#253746]">
                          {item.company}
                        </h3>

                        <p className="mt-1 text-base font-bold text-[#0957C3]">
                          {item.role}
                        </p>
                      </div>

                      <Badge
                        variant="secondary"
                        className="w-fit rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600"
                      >
                        <CalendarDays className="mr-2 h-4 w-4 text-[#0957C3]" />
                        {item.period}
                      </Badge>
                    </div>

                    <p className="mt-5 text-sm leading-7 text-muted-foreground">
                      {item.description}
                    </p>

                    <Separator className="my-6" />

                    <div className="grid gap-3">
                      {item.achievements.map((achievement) => (
                        <Card
                          key={achievement}
                          className="rounded-2xl border-slate-100 bg-slate-50 shadow-none"
                        >
                          <CardContent className="flex items-start gap-3 p-4">
                            <CheckCircle2
                              size={19}
                              className="mt-0.5 shrink-0 text-[#0957C3]"
                            />

                            <p className="text-sm leading-6 text-muted-foreground">
                              {achievement}
                            </p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
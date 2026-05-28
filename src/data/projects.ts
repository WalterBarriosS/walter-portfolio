import type { Project } from "../types/portfolio";

export const projects: Project[] = [
  {
    title: "Sistema de Tickets",
    category: "Sistema interno",
    description:
      "Plataforma para registrar, gestionar y dar seguimiento a incidencias y requerimientos internos de la organización.",
    impact:
      "Mejora la trazabilidad de solicitudes, la atención por áreas y el control de estados en tiempo real.",
    technologies: ["React", "Python", "PostgreSQL", "Docker", "Microsoft 365"],
  },
  {
    title: "Sistema de Cobranzas",
    category: "Gestión empresarial",
    description:
      "Sistema orientado al seguimiento, control y gestión de comunicaciones relacionadas con cobranzas.",
    impact:
      "Centraliza información clave, reduce tareas manuales y mejora el control operativo del proceso.",
    technologies: ["React", "FastAPI", "PostgreSQL", "WhatsApp API"],
  },
  {
    title: "SmartPricing / Relevo de precios",
    category: "Pricing & ventas",
    description:
      "Módulo web para gestionar relevos de precios, productos, clientes y validaciones comerciales.",
    impact:
      "Optimiza el registro de información comercial y reduce lecturas innecesarias mediante uso de cache y consultas específicas.",
    technologies: ["React", "TypeScript", "Firestore", "Tailwind CSS"],
  },
  {
    title: "RPA Promart integrado con SAP B1",
    category: "Automatización RPA",
    description:
      "Automatización para descargar órdenes, procesar archivos Excel y preparar información para su integración con SAP Business One.",
    impact:
      "Reduce carga manual, mejora la trazabilidad y agiliza el flujo operativo de órdenes comerciales.",
    technologies: ["C#", ".NET", "Playwright", "Excel", "SAP Business One"],
  },
  {
    title: "Automatización Tipo de Cambio",
    category: "Integración financiera",
    description:
      "Automatización para consultar tipo de cambio, almacenarlo y enviarlo a distintas sociedades en SAP Business One.",
    impact:
      "Estandariza el registro diario del tipo de cambio y reduce errores operativos en el proceso.",
    technologies: ["C#", ".NET", "SQL Server", "SAP Service Layer"],
  },
  {
    title: "APIs empresariales",
    category: "Backend & APIs",
    description:
      "Desarrollo de servicios backend para integrar aplicaciones internas, bases de datos y plataformas corporativas.",
    impact:
      "Permite conectar sistemas, automatizar procesos y exponer información de negocio de forma controlada.",
    technologies: ["C#", "ASP.NET Core", "Python", "FastAPI", "SQL Server"],
  },
];
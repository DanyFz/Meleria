/**
 * CONFIGURACIÓN CENTRAL DEL NEGOCIO - MELERIA
 * 
 * Este archivo centraliza todos los datos comerciales, fiscales, de contacto,
 * seguro de responsabilidad civil y flags de crecimiento futuro.
 * 
 * Cualquier cambio futuro (ej: transición a Sociedad Limitada, cambio de teléfono,
 * activación de servicio 24 horas) se realiza aquí y se propaga automáticamente.
 */

export interface BusinessConfig {
  branding: {
    commercialName: string;
    legalName: string;
    legalEntity: "Autónomo" | "Sociedad Limitada" | "Comunidad de Bienes";
    taxId: string; // NIF / CIF
    slogan: string;
    subSlogan: string;
    serviceArea: string;
  };
  contact: {
    phone: string;
    phoneDisplay: string;
    whatsappNumber: string;
    email: string;
    registeredAddress: string;
    coverageCities: string[];
    operatingHours: {
      regular: string;
      emergencies: string;
      is24HoursActive: boolean; // Flag para activar urgencias 24h a futuro
    };
  };
  trustAndLegal: {
    hasCivilLiabilityInsurance: boolean;
    insuranceStatement: string;
    warrantyStatement: string;
  };
  socialLinks: {
    instagram?: string;
    facebook?: string;
    googleBusinessMapUrl?: string;
  };
  whatsappTemplates: {
    emergency: string;
    budget: string;
    general: string;
  };
}

export const SHOW_PORTFOLIO_PUBLICLY = false;

export const BUSINESS_CONFIG: BusinessConfig = {
  branding: {
    commercialName: "Meleria Grup",
    // Datos preparados para transición rápida de Autónomo a S.L.
    legalName: "Meleria Grup - Servicios Integrales",
    legalEntity: "Autónomo", // Cambiar a "Sociedad Limitada" cuando se constituya
    taxId: "PENDIENTE_DE_ASIGNAR", // Se actualizará al DNI/CIF definitivo
    slogan: "Un solo equipo, todas las soluciones",
    subSlogan: "Reformas, instalaciones, reparaciones y mantenimiento para tu hogar y negocio",
    serviceArea: "Barcelona y alrededores",
  },
  contact: {
    phone: "+34631385976",
    phoneDisplay: "631 38 59 76",
    whatsappNumber: "34631385976",
    email: "meleriahomeservices@gmail.com",
    registeredAddress: "Barcelona, España",
    coverageCities: [
      "Barcelona",
      "L'Hospitalet de Llobregat",
      "Badalona",
      "Santa Coloma de Gramenet",
      "Cornellà de Llobregat",
      "Sant Cugat del Vallès",
      "Esplugues de Llobregat",
      "Sant Just Desvern",
      "Sant Feliu de Llobregat",
      "El Prat de Llobregat",
    ],
    operatingHours: {
      regular: "Lunes a Sábado de 7:00 a 17:00",
      emergencies: "Atención prioritaria según disponibilidad en horario laboral",
      is24HoursActive: false, // REGLA: No ofrecer 24h permanente hasta contar con equipo
    },
  },
  trustAndLegal: {
    hasCivilLiabilityInsurance: true,
    insuranceStatement:
      "Trabajamos con responsabilidad y compromiso. Contamos con un seguro de responsabilidad civil para ofrecer mayor tranquilidad y respaldo en el desarrollo de nuestra actividad profesional.",
    warrantyStatement:
      "Todos nuestros trabajos cuentan con las garantías correspondientes conforme a la normativa vigente. Nos comprometemos a realizar cada servicio con profesionalidad, responsabilidad y atención a los detalles, ofreciendo a nuestros clientes la tranquilidad y confianza que merecen.",
  },
  socialLinks: {
    instagram: "https://instagram.com/meleria_servicios",
    facebook: "https://facebook.com/meleria_servicios",
    googleBusinessMapUrl: "https://maps.google.com/?q=Barcelona",
  },
  whatsappTemplates: {
    emergency:
      "Hola Meleria Grup, tengo una avería urgente en Barcelona o alrededores. Necesito asistencia prioritaria.",
    budget:
      "Hola Meleria Grup, me pongo en contacto desde vuestra web para solicitar información y presupuesto.",
    general:
      "Hola Meleria Grup, me gustaría consultar vuestros servicios de reformas e instalaciones.",
  },
};

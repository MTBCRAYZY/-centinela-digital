import { starterResources } from "./domain";

type Translation = { en: string; es: string };

export type Support = {
  name: Translation;
  service: Translation;
  href?: string;
  phone?: string;
};

const [emergency, justice, stateWomen] = starterResources;

export const meterSupport = {
  school: {
    name: {
      en: "School counseling or administration",
      es: "Orientación escolar o dirección",
    },
    service: {
      en: "At your school · Ask a trusted staff member for support and safety measures.",
      es: "En tu plantel · Pide apoyo y medidas de protección a alguien de confianza del personal escolar.",
    },
    href: "/estudiantes",
  },
  justice: {
    name: { en: "Justice Centers for Women", es: justice.name },
    service: {
      en: "Mexico · Find legal, psychological, and social support through the official portal.",
      es: "México · Localiza atención jurídica, psicológica y social en el portal oficial.",
    },
    href: justice.url,
  },
  stateWomen: {
    name: { en: "State of Mexico Secretariat for Women", es: stateWomen.name },
    service: {
      en: "State of Mexico · Consult the official portal for local support services.",
      es: "Estado de México · Consulta el portal oficial para conocer los servicios locales de apoyo.",
    },
    href: stateWomen.url,
  },
  victims: {
    name: {
      en: "Victim support centers",
      es: "Centros de atención a víctimas",
    },
    service: {
      en: "Find guidance for victims of federal crimes and human rights violations.",
      es: "Encuentra orientación para víctimas de delitos federales o violaciones a derechos humanos.",
    },
    href: "/ayuda#official-ceav",
  },
  children: {
    name: {
      en: "Child protection services",
      es: "Protección de niñas, niños y adolescentes",
    },
    service: {
      en: "Find support if a child or teen is experiencing abuse or neglect.",
      es: "Consulta cómo pedir apoyo ante maltrato, abuso o descuido de una niña, niño o adolescente.",
    },
    href: "/ayuda#official-dif",
  },
  digital: {
    name: {
      en: "State of Mexico cyber police",
      es: "Policía Cibernética del Estado de México",
    },
    service: {
      en: "Find official contact details for help with online harassment or threats.",
      es: "Consulta el contacto oficial para recibir orientación sobre acoso o amenazas en línea.",
    },
    href: "/ayuda#official-cibernetica",
  },
  health: {
    name: { en: "Health center or hospital", es: "Centro de salud u hospital" },
    service: {
      en: "In your area · Ask for medical care or go to an emergency department if you need urgent care.",
      es: "En tu localidad · Solicita atención médica o acude a urgencias si necesitas atención inmediata.",
    },
  },
  emergency: {
    name: { en: "Emergency services in Mexico", es: emergency.name },
    service: {
      en: "Nationwide · Call for immediate danger or an ambulance.",
      es: "Cobertura nacional · Llama si hay peligro inmediato o necesitas una ambulancia.",
    },
    phone: emergency.phone,
  },
} satisfies Record<string, Support>;

export type SupportId = keyof typeof meterSupport;

type Level = {
  id: string;
  name: Translation;
  situations: {
    name: Translation;
    action: Translation;
    support: SupportId[];
  }[];
};

export const meterLevels: Level[] = [
  {
    id: "warning",
    name: {
      en: "Recognize the warning signs",
      es: "Reconoce las señales de alerta",
    },
    situations: [
      {
        name: {
          en: "Mocking, insults, or humiliation",
          es: "Burlas, insultos o humillaciones",
        },
        action: {
          en: "Talk to someone you trust. If it happens at school, ask what steps staff can take to protect you.",
          es: "Habla con alguien de confianza. Si ocurre en la escuela, pregunta qué medidas puede tomar el personal para protegerte.",
        },
        support: ["school", "children"],
      },
      {
        name: {
          en: "Controlling who you see or talk to",
          es: "Controlar con quién sales o hablas",
        },
        action: {
          en: "Reach out to someone you trust when you can do so safely. Ask a support service to help you plan how to stay safe.",
          es: "Contacta a alguien de confianza cuando puedas hacerlo con seguridad. Pide ayuda a un servicio de apoyo para planear cómo protegerte.",
        },
        support: ["victims", "justice"],
      },
      {
        name: {
          en: "Demanding passwords or tracking your location",
          es: "Exigir contraseñas o vigilar tu ubicación",
        },
        action: {
          en: "Use a safe device to seek help. Review account access and location sharing only if doing so will not put you at greater risk.",
          es: "Usa un dispositivo seguro para pedir ayuda. Revisa los accesos a tus cuentas y el uso compartido de tu ubicación solo si puedes hacerlo sin exponerte a un riesgo mayor.",
        },
        support: ["digital", "victims"],
      },
    ],
  },
  {
    id: "support",
    name: { en: "Seek support", es: "Busca apoyo" },
    situations: [
      {
        name: {
          en: "Harassment or threats, in person or online",
          es: "Acoso o amenazas, en persona o por internet",
        },
        action: {
          en: "Tell someone you trust and ask for guidance. Save messages only if it is safe. If you are in immediate danger, call 911 in Mexico.",
          es: "Cuéntaselo a alguien de confianza y pide orientación. Guarda mensajes solo si es seguro. Si hay peligro inmediato, llama al 911 en México.",
        },
        support: ["digital", "victims", "emergency"],
      },
      {
        name: {
          en: "Taking your money or withholding your documents",
          es: "Quitarte dinero o retener tus documentos",
        },
        action: {
          en: "Ask for legal or social support to learn how to regain access to your money or documents safely.",
          es: "Pide orientación jurídica o social para saber cómo recuperar el acceso a tu dinero o documentos de forma segura.",
        },
        support: ["victims", "stateWomen"],
      },
      {
        name: {
          en: "Pushing, grabbing, or hitting",
          es: "Empujones, jalones o golpes",
        },
        action: {
          en: "Move to a safer place if you can and seek medical care for pain or injuries. Call 911 if you are in immediate danger or need an ambulance.",
          es: "Si puedes, ve a un lugar más seguro y busca atención médica si tienes dolor o lesiones. Llama al 911 si hay peligro inmediato o necesitas una ambulancia.",
        },
        support: ["health", "victims", "emergency"],
      },
    ],
  },
  {
    id: "urgent",
    name: { en: "Get urgent help", es: "Busca ayuda urgente" },
    situations: [
      {
        name: {
          en: "Sexual assault or forced sexual contact",
          es: "Agresión sexual o contacto sexual forzado",
        },
        action: {
          en: "Seek medical care as soon as possible. You can ask a trusted person to go with you. Call 911 if you are in immediate danger or need an ambulance.",
          es: "Busca atención médica lo antes posible. Puedes pedirle a alguien de confianza que te acompañe. Llama al 911 si hay peligro inmediato o necesitas una ambulancia.",
        },
        support: ["health", "victims", "emergency"],
      },
      {
        name: {
          en: "Strangulation or serious injury",
          es: "Estrangulamiento o lesiones graves",
        },
        action: {
          en: "Call 911 from a safe place if you can. Seek urgent medical care after strangulation, even if there are no visible marks.",
          es: "Si puedes, llama al 911 desde un lugar seguro. Busca atención médica urgente tras un estrangulamiento, aunque no haya marcas visibles.",
        },
        support: ["emergency", "health"],
      },
      {
        name: {
          en: "Death threats or threats with a weapon",
          es: "Amenazas de muerte o con un arma",
        },
        action: {
          en: "If you can do so safely, get away and call 911 from a safe place. Avoid confronting the person.",
          es: "Si puedes hacerlo sin exponerte, aléjate y llama al 911 desde un lugar seguro. Evita confrontar a la persona.",
        },
        support: ["emergency", "victims"],
      },
    ],
  },
];

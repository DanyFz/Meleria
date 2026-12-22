export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿Tenéis seguro de responsabilidad civil?',
    answer:
      'Sí. Todos los trabajos que hacemos en viviendas, comunidades y locales están cubiertos por nuestro seguro de responsabilidad civil en vigor.',
  },
  {
    question: '¿Cuál es vuestro horario? ¿Hacéis urgencias de noche?',
    answer:
      'Trabajamos de lunes a sábado, de 7:00 a 17:00. Si tienes una fuga, un corte de luz o una filtración dentro de ese horario, te damos prioridad. No hacemos guardia nocturna 24 horas.',
  },
  {
    question: '¿Podéis encargaros de varios oficios en la misma obra?',
    answer:
      'Sí. En Meleria Grup cubrimos fontanería, electricidad, pintura, climatización, pladur, gotelé, impermeabilizaciones, montaje de muebles y carpintería, así que no tienes que coordinar a varias empresas distintas.',
  },
  {
    question: '¿Los trabajos tienen factura y garantía?',
    answer:
      'Siempre. Entregamos presupuesto cerrado antes de empezar y factura con la garantía legal que corresponde a cada trabajo.',
  },
  {
    question: '¿Hasta dónde os desplazáis?',
    answer:
      "Trabajamos en toda Barcelona ciudad y alrededores: L'Hospitalet, Badalona, Santa Coloma, Cornellà, Esplugues, Sant Just, Sant Feliu, El Prat y Sant Cugat.",
  },
  {
    question: '¿Cómo pido presupuesto?',
    answer:
      'Rellena el formulario aquí al lado (puedes subir hasta 3 fotos si ya las tienes) o escríbenos por WhatsApp. Si hace falta medir en persona, quedamos un día sin compromiso.',
  },
];

import type { ImageMetadata } from "astro";
import shareImage from "./assets/photos/despre/expertiza.jpeg";

import despreEs1 from "./assets/photos/despre/event-specialist-1.jpeg";
import despreEs2 from "./assets/photos/despre/event-specialist-2.jpeg";
import despreEs3 from "./assets/photos/despre/event-specialist-3.jpeg";
import despreEs4 from "./assets/photos/despre/event-specialist-4.jpeg";
import despreExpertiza from "./assets/photos/despre/expertiza.jpeg";

import weddingHero from "./assets/photos/wedding/hero.jpeg";
import weddingC2a from "./assets/photos/wedding/c-2a.jpeg";
import weddingC2b from "./assets/photos/wedding/c-2b.jpeg";
import weddingC2c from "./assets/photos/wedding/c-2c.jpeg";
import weddingA1 from "./assets/photos/wedding/a-1.jpeg";
import weddingA2 from "./assets/photos/wedding/a-2.jpeg";
import weddingA3 from "./assets/photos/wedding/a-3.jpeg";
import weddingA4 from "./assets/photos/wedding/a-4.jpeg";

import eventManagementCollage from "./assets/photos/event-management/collage.jpeg";
import eventManagement2 from "./assets/photos/event-management/2.jpeg";

import irisA1 from "./assets/photos/iris/a-1.jpeg";
import irisA2 from "./assets/photos/iris/a-2.jpeg";
import irisA3 from "./assets/photos/iris/a-3.jpeg";
import irisA4 from "./assets/photos/iris/a-4.jpeg";
import irisB1 from "./assets/photos/iris/b-1.jpeg";
import irisB2 from "./assets/photos/iris/b-2.jpeg";

import contactPortrait from "./assets/photos/contact/portrait.jpeg";

export const site = {
  name: "Irina Bocancea",
  titleDisplay: "IRINA BOCANCEA",
  metaTitle: "Irina Bocancea — Wedding Planner & Event Designer | București",
  description:
    "Wedding planner și event designer cu peste 19 ani de experiență și 1.000+ evenimente. Nunți, evenimente corporate și private, în România și internațional.",
  ogTitle: "Irina Bocancea — Wedding Planner & Creative Director",
  ogDescription:
    "Evenimente cu identitate, construite cu rigoare, rafinament și atenție la fiecare detaliu.",
  locale: "ro_RO",
  instagram: "https://www.instagram.com/irinabocancea/",
  linkedin: "https://ro.linkedin.com/in/irinabocancea",
  shareImage,
} as const;

export const menu = [
  { path: "", label: "ACASĂ" },
  { path: "despre", label: "DESPRE" },
  { path: "servicii", label: "SERVICII", marker: ">" },
  { path: "contact", label: "CONTACT" },
] as const;

export type ImageLayout = "four" | "three" | "two" | "single" | "gallery";

export type TextBlock = {
  kind: "text";
  paragraphs: string[];
};

export type ListBlock = {
  kind: "list";
  title: string;
  items: string[];
};

export type ImageBlock = {
  kind: "images";
  layout: ImageLayout;
  images: ImageMetadata[];
  objectPosition?: string;
};

export type StoryPart = TextBlock | ListBlock | ImageBlock;

export type Chapter = {
  id: string;
  title: string;
  lead?: string;
  parts: StoryPart[];
};

export const despre = {
  chapters: [
    {
      id: "event-specialist",
      title: "Event Specialist & Creative Director",
      parts: [
        {
          kind: "images",
          layout: "four",
          images: [despreEs1, despreEs2, despreEs3, despreEs4],
          objectPosition: "center",
        },
        {
          kind: "text",
          paragraphs: [
            "De mai bine de 19 ani, construiesc evenimente la intersecția dintre concept, strategie creativă și execuție impecabilă. Peste 1.000 de proiecte — nunți, evenimente corporate, lansări de produs, conferințe, concerte și celebrări private — mi-au format o convingere simplă: fiecare eveniment merită o identitate proprie, gândită pornind de la context, obiective și oamenii care îi dau sens.",
            "Abordarea mea se sprijină pe rigoare, coerență vizuală și o atenție autentică pentru detaliu. Pentru mine, direcția creativă și managementul operațional nu sunt discipline separate, ci cele două fețe ale aceluiași proces — iar echilibrul dintre ele face diferența dintre un eveniment reușit și unul memorabil.",
            "Proiectele de dimensiuni și complexități diferite, desfășurate în România și în străinătate, mi-au conturat felul în care abordez fiecare colaborare: cu discernământ estetic, structură, responsabilitate și discreție.",
          ],
        },
      ],
    },
    {
      id: "expertiza",
      title: "Expertiză & Formare profesională",
      lead: "*Intuiție creativă, susținută de structură și cunoaștere*",
      parts: [
        {
          kind: "images",
          layout: "single",
          images: [despreExpertiza],
          objectPosition: "50% 28%",
        },
        {
          kind: "text",
          paragraphs: [
            "Excelența în industria evenimentelor nu este un dat, ci rezultatul experienței, al disciplinei și al unei curiozități profesionale care nu se oprește niciodată.",
            "Sunt absolventă a unui MBA în Managementul Afacerilor și am urmat programe de specializare în Event Management și Wedding Planning la Londra — o formare care completează experiența practică printr-o perspectivă strategică asupra planificării, bugetării și managementului de proiect.",
          ],
        },
        {
          kind: "list",
          title: "Recunoaștere",
          items: [
            "Nominalizare în **Top 5 Romanian Best Wedding Planners** — Wezoree, platformă internațională dedicată industriei nunților și furnizorilor premium",
            "**Premiul I, categoria Best Ballroom** — Romanian Hospitality Awards, doi ani consecutiv (2025 și 2026), pentru Iris Orangerie",
            "**Cea mai bună locație de nunți din București** — Mariage Fest, Gala Furnizorilor din Industria Nunților (2025), pentru Iris Orangerie",
          ],
        },
        {
          kind: "text",
          paragraphs: [
            "Implicarea în dezvoltarea unui business din industria ospitalității mi-a extins perspectiva asupra evenimentelor: de la poziționarea unui brand și construcția unui concept, până la managementul și evoluția unui spațiu dedicat celebrărilor.",
            "Continui să explorez noi direcții creative și să urmăresc îndeaproape evoluția industriei, cu un singur obiectiv: să ofer fiecărui client nu doar un rezultat impecabil, ci un proces profesionist și o experiență construită cu sens.",
          ],
        },
      ],
    },
  ],
} satisfies { chapters: Chapter[] };

export type Service = {
  slug: string;
  title: string;
  lead?: string;
  parts: StoryPart[];
  image: ImageMetadata;
  imageAlt: string;
  /** CSS object-position for listing crops (default: centered). */
  imageObjectPosition?: string;
};

export const services: Service[] = [
  {
    slug: "wedding-planning-event-design",
    title: "Wedding Planning & Event Design",
    lead: "*O abordare personalizată. O identitate distinctă pentru fiecare eveniment.*",
    image: weddingHero,
    imageAlt: "Wedding planning & event design",
    parts: [
      {
        kind: "images",
        layout: "single",
        images: [weddingHero],
      },
      {
        kind: "text",
        paragraphs: [
          "În ultimii 15 ani, m-am dedicat cu precădere organizării de nunți, dezvoltând o abordare în care povestea, personalitatea și universul fiecărui cuplu devin punctul de plecare al întregului concept.",
          "De la definirea direcției creative și selecția furnizorilor, la designul spațiului, construcția experienței și coordonarea fiecărei etape, totul se integrează într-o viziune unitară.",
        ],
      },
      {
        kind: "images",
        layout: "three",
        images: [weddingC2a, weddingC2b, weddingC2c],
      },
      {
        kind: "text",
        paragraphs: [
          "Estetica, proporțiile, materialele, cromatica și lumina vorbesc același limbaj vizual. Fiecare alegere contribuie la o atmosferă care reflectă autentic identitatea celor care găzduiesc evenimentul.",
          "Fiecare proiect este creat individual, fără formule prestabilite sau soluții repetate. Rezultatul: evenimente cu personalitate, în care expresia estetică este susținută de o organizare riguroasă și o execuție atent coordonată.",
        ],
      },
      {
        kind: "images",
        layout: "gallery",
        images: [weddingA1, weddingA2, weddingA3, weddingA4],
      },
    ],
  },
  {
    slug: "event-management-creative-production",
    title: "Event Management & Creative Production",
    lead: "*Dincolo de convențional. De la evenimente intime la producții de amploare.*",
    image: eventManagementCollage,
    imageAlt: "Event management & creative production",
    parts: [
      {
        kind: "images",
        layout: "single",
        images: [eventManagementCollage],
      },
      {
        kind: "text",
        paragraphs: [
          "Experiența mea acoperă o gamă largă de formate — de la întâlniri restrânse, cu 50 de invitați, până la producții de amploare, cu până la 3.000 de participanți.",
          "Am conceput și coordonat evenimente corporate, lansări de produs, inaugurări de locații, evenimente de companie, conferințe, seminarii, concerte, teambuilding-uri și celebrări private, în România și în destinații internaționale.",
          "Această diversitate mi-a format capacitatea de a înțelege particularitățile fiecărui tip de eveniment și de a integra viziunea creativă într-un proces complex: planificare, logistică, bugetare, managementul echipelor și coordonare operațională.",
          "Indiferent de amploare, principiile rămân aceleași: claritate în concept, precizie în execuție și o atenție constantă la experiența fiecărui invitat.",
          "Pentru că un eveniment reușit nu este o simplă succesiune de momente bine organizate, ci o experiență coerentă — de la prima interacțiune până la ultimul detaliu.",
        ],
      },
      {
        kind: "images",
        layout: "single",
        images: [eventManagement2],
      },
    ],
  },
  {
    slug: "iris-orangerie",
    title: "Iris Orangerie",
    lead: "**A space with its own identity**",
    image: irisA1,
    imageAlt: "Iris Orangerie",
    parts: [
      {
        kind: "images",
        layout: "four",
        images: [irisA1, irisA2, irisA3, irisA4],
      },
      {
        kind: "text",
        paragraphs: [
          "Iris Orangerie este una dintre cele mai importante extensii ale parcursului meu profesional și antreprenorial. În calitate de business developer și event director, sunt implicată direct în dezvoltarea unui concept distinct pe piața evenimentelor din România: prima seră premium de evenimente din țară.",
          "Gândită ca un loc în care arhitectura și natura se completează firesc, Iris Orangerie propune o alternativă la spațiile convenționale — un cadru cu identitate vizuală proprie și un potențial creativ aparte.",
          "Aici, spațiul devine parte integrantă a evenimentului. Lumina, vegetația și designul interior compun un ambient care poate fi reinterpretat în funcție de conceptul și personalitatea fiecărei celebrări.",
          "Nunți și recepții private, evenimente corporate, lansări sau întâlniri speciale — Iris Orangerie oferă cadrul pentru experiențe construite în jurul esteticii, ospitalității și atenției pentru detaliu.",
          "Rolul meu depășește organizarea de evenimente: cuprinde direcția de business, poziționarea și identitatea conceptului, precum și definirea standardelor de experiență și servicii.",
          "Pentru mine, Iris Orangerie reprezintă întâlnirea dintre viziunea creativă, experiența acumulată și perspectiva antreprenorială. Un loc în care fiecare eveniment își construiește propria identitate, iar spațiul devine parte din povestea lui.",
          "Orangeria Iris este o diviziune a business-ului Iris, cu o istorie de peste 52 de ani în industria florilor, care și-a pus semnătura pe cele mai impresionante construcții florale, evenimente și decoruri din România.",
        ],
      },
      {
        kind: "images",
        layout: "two",
        images: [irisB1, irisB2],
      },
    ],
  },
];

const formspreeId = import.meta.env.PUBLIC_FORMSPREE_ID ?? "";

export const contact = {
  title: "Să construim împreună următorul eveniment",
  lead: "Fiecare colaborare începe cu o conversație. Împărtășiți-mi câteva gânduri despre evenimentul pe care vi-l imaginați, iar eu vă voi contacta pentru a discuta detaliile.",
  phone: "+40 725 360 924",
  phoneHref: "tel:+40725360924",
  email: "contact@irinabocancea.ro",
  portrait: contactPortrait,
  portraitAlt: "Irina Bocancea",
  portraitObjectPosition: "53% 33%",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/irinabocancea/" },
    { label: "LinkedIn", href: "https://ro.linkedin.com/in/irinabocancea" },
  ],
  formspreeAction: formspreeId ? `https://formspree.io/f/${formspreeId}` : "",
  form: {
    title: "Formular „Solicită o ofertă”",
    name: "Nume și prenume",
    email: "Email",
    phone: "Telefon",
    eventTypesLabel: "Tip eveniment",
    eventTypes: [
      "Wedding Planning & Coordination",
      "Event Planning & Event Design",
      "Corporate Event Planning",
      "Consultanță",
    ],
    message: "Mesaj",
    submit: "Trimite solicitarea",
    success:
      "Vă mulțumesc! Solicitarea a fost trimisă. Revin către dumneavoastră în cel mai scurt timp.",
    error:
      "Solicitarea nu a putut fi trimisă. Vă rugăm să încercați din nou sau să scrieți la contact@irinabocancea.ro.",
  },
} as const;

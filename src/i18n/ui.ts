export const locales = ["ca", "es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ca";

export const localeNames: Record<Locale, string> = {
  ca: "CA",
  es: "ES",
  en: "EN",
};

type Dict = Record<Locale, string>;

// All static interface text — nav, headings, labels, footer. Project
// content (titles, notes, synopses) lives in the content collections
// instead, since that’s project-specific, not interface chrome.
export const ui = {
  nav: {
    work: { ca: "Treballs", es: "Trabajos", en: "Work" },
    about: { ca: "Sobre mi", es: "Sobre mí", en: "About" },
    contact: { ca: "Contacte", es: "Contacto", en: "Contact" },
  },
  home: {
    heroTitle: {
      ca: "Productor audiovisual a Barcelona. Talent jove, projectes des de zero.",
      es: "Productor audiovisual en Barcelona. Talento joven, proyectos desde cero.",
      en: "Audiovisual producer in Barcelona. Young talent, projects from scratch.",
    },
    scrollCue: { ca: "desplaça", es: "desplaza", en: "scroll" },
    railLabel: { ca: "Projectes", es: "Proyectos", en: "Projects" },
  },
  work: {
    eyebrow: { ca: "Treballs", es: "Trabajos", en: "Work" },
    heading: {
      ca: "Tot, en un sol lloc.",
      es: "Todo, en un solo lugar.",
      en: "Everything, in one place.",
    },
    metaDescription: {
      ca: "Curtmetratges, videoclips i fotollibres produïts per Èric Camacho, productor audiovisual a Barcelona.",
      es: "Cortometrajes, videoclips y fotolibros producidos por Èric Camacho, productor audiovisual en Barcelona.",
      en: "Short films, music videos and photobooks produced by Èric Camacho, an audiovisual producer in Barcelona.",
    },
    upcoming: { ca: "Properament", es: "Próximamente", en: "Upcoming" },
    otherExperience: { ca: "Altres experiències", es: "Otras experiencias", en: "Other experience" },
  },
  project: {
    synopsis: { ca: "Sinopsi", es: "Sinopsis", en: "Synopsis" },
    stills: { ca: "Fotogrames", es: "Fotogramas", en: "Stills" },
    for: { ca: "Per a", es: "Para", en: "For" },
    directedBy: { ca: "Dirigit per", es: "Dirigido por", en: "Directed by" },
    and: { ca: "i", es: "y", en: "and" },
    producedBy: { ca: "produït per", es: "producido por", en: "produced by" },
    soundOn: { ca: "Activa el so", es: "Activar sonido", en: "Sound on" },
    onInstagram: { ca: "Veure-ho a Instagram", es: "Ver en Instagram", en: "Watch on Instagram" },
    stillFrom: { ca: "Fotograma de", es: "Fotograma de", en: "Still from" },
    dir: { ca: "Dir.", es: "Dir.", en: "Dir." },
    backToWork: { ca: "← Tornar a treballs", es: "← Volver a trabajos", en: "← Back to work" },
    // Alt text and button labels read out by screen readers.
    photo: { ca: "foto", es: "foto", en: "photo" },
    previousPhoto: { ca: "Foto anterior", es: "Foto anterior", en: "Previous photo" },
    nextPhoto: { ca: "Foto següent", es: "Foto siguiente", en: "Next photo" },
    poster: { ca: "cartell", es: "cartel", en: "poster" },
    endCredits: { ca: "crèdits finals", es: "créditos finales", en: "end credits" },
  },
  about: {
    eyebrow: { ca: "Sobre mi", es: "Sobre mí", en: "About" },
    metaDescription: {
      ca: "Èric Camacho és productor i estudiant de producció a l’ESCAC, a Barcelona. Treballa en curtmetratges i videoclips, des de zero.",
      es: "Èric Camacho es productor y estudiante de producción en ESCAC, en Barcelona. Trabaja en cortometrajes y videoclips, desde cero.",
      en: "Èric Camacho is a producer and production student at ESCAC in Barcelona, working on short films and music videos from scratch.",
    },
    bio: [
      {
        ca: "Sóc productor i estudiant de producció a l’ESCAC, a Barcelona. La major part de la meva trajectòria és en curtmetratges estudiantils, treballant a una escala prou petita perquè produir volgués dir tocar gairebé tots els departaments pel camí. Últimament també m’he anat endinsant en els videoclips, un ritme diferent, però el mateix instint de fons.",
        es: "Soy productor y estudiante de producción en ESCAC, en Barcelona. La mayor parte de mi trayectoria está en cortometrajes estudiantiles, trabajando a una escala lo bastante pequeña como para que producir significara tocar casi todos los departamentos por el camino. Últimamente también me he ido adentrando en los videoclips, un ritmo distinto, pero el mismo instinto de fondo.",
        en: "I’m a producer and production student at ESCAC, in Barcelona, specializing in production. Most of my track record is in student short films, working at a scale small enough that producing meant touching nearly every department along the way. Lately I’ve also been moving into music videos, a different rhythm, but the same instinct underneath.",
      },
      {
        ca: "Em considero un productor a qui li agrada submergir-se en el procés creatiu i impulsar la visió de l’equip artístic, no només mantenir les coses dins del calendari. Això ve dels càrrecs pels quals he passat abans de produir, 1r ajudant de direcció, cap de producció, on vaig aprendre que un rodatge només surt bé si les persones que el fan no han de pensar en res més que l’escena que tenen davant. Aquesta continua sent la feina, tal com ho veig: obrir camí perquè la visió realment es faci realitat.",
        es: "Me considero un productor al que le gusta sumergirse en el proceso creativo e impulsar la visión del equipo artístico, no solo mantener las cosas dentro del calendario. Eso viene de los puestos por los que pasé antes de producir, primer ayudante de dirección, jefe de producción, donde aprendí que un rodaje solo sale bien si las personas que lo hacen no tienen que pensar en nada más que en la escena que tienen delante. Ese sigue siendo el trabajo, tal como yo lo veo: abrir camino para que la visión realmente se haga realidad.",
        en: "I think of myself as a producer who likes to get immersed in the creative process and push the artistic team’s vision forward, not just keep things running on schedule. That comes from the roles I passed through before producing, 1st AD, head of production, where I learned that a shoot only goes well if the people making it don’t have to think about anything except the scene in front of them. That’s still the job, as I see it: clear the way so the vision actually gets made.",
      },
    ] as Dict[],
  },
  contact: {
    eyebrow: { ca: "Contacte", es: "Contacto", en: "Contact" },
    metaDescription: {
      ca: "Contacta amb Èric Camacho, productor audiovisual a Barcelona: correu electrònic i Instagram.",
      es: "Contacta con Èric Camacho, productor audiovisual en Barcelona: correo electrónico e Instagram.",
      en: "Get in touch with Èric Camacho, an audiovisual producer in Barcelona: email and Instagram.",
    },
    heading: { ca: "Parlem.", es: "Hablemos.", en: "Let’s talk." },
  },
  footer: {
    getInTouch: { ca: "Contacta’m", es: "Contáctame", en: "Get in touch" },
  },
  meta: {
    // The home page's browser-tab title, after the name (the other pages reuse their nav label).
    homeTitle: {
      ca: "Productor audiovisual a Barcelona",
      es: "Productor audiovisual en Barcelona",
      en: "Audiovisual producer in Barcelona",
    },
    description: {
      ca: "Èric Camacho, productor audiovisual. Curtmetratges i videoclips, produïts des de zero.",
      es: "Èric Camacho, productor audiovisual. Cortometrajes y videoclips, producidos desde cero.",
      en: "Èric Camacho, audiovisual producer. Short films and music videos, produced from the ground up.",
    },
  },
  notFound: {
    heading: { ca: "Pàgina no trobada.", es: "Página no encontrada.", en: "Page not found." },
    body: {
      ca: "Aquesta pàgina no existeix o s’ha mogut d’adreça.",
      es: "Esta página no existe o se ha movido de dirección.",
      en: "This page doesn’t exist, or it moved somewhere else.",
    },
    cta: { ca: "Torna a l’inici", es: "Volver al inicio", en: "Back to home" },
  },
} as const;

// Small closed vocabularies reused across many projects — translated once
// here instead of per project. Keyed by the English value stored in each
// content file’s frontmatter (that value also IS the English display text).
export const typeLabels: Record<string, Dict> = {
  "Short film": { ca: "Curtmetratge", es: "Cortometraje", en: "Short film" },
  "Music video": { ca: "Videoclip", es: "Videoclip", en: "Music video" },
  Photobook: { ca: "Fotollibre", es: "Fotolibro", en: "Photobook" },
  Spot: { ca: "Espot", es: "Spot", en: "Spot" },
};

export const roleLabels: Record<string, Dict> = {
  Producer: { ca: "Productor", es: "Productor", en: "Producer" },
  "Production manager": { ca: "Director de producció", es: "Director de producción", en: "Line producer" },
  "Production assistant": { ca: "Auxiliar de producció", es: "Auxiliar de producción", en: "Production assistant" },
  "1st AD": { ca: "1r ajudant de direcció", es: "1er ayudante de dirección", en: "1st AD" },
  "Head of production": { ca: "Cap de producció", es: "Jefe de producción", en: "Production manager" },
};

export function t(dict: Dict, locale: Locale): string {
  return dict[locale];
}

export function typeLabel(value: string, locale: Locale): string {
  return typeLabels[value]?.[locale] ?? value;
}

export function roleLabel(value: string, locale: Locale): string {
  return roleLabels[value]?.[locale] ?? value;
}

// One or more names joined with the locale's "and": "Eloi Rodés",
// "Ines Garriga i Adrià Sánchez".
export function joinNames(names: string[], locale: Locale): string {
  if (names.length <= 1) return names[0] ?? "";
  return `${names.slice(0, -1).join(", ")} ${t(ui.project.and, locale)} ${names[names.length - 1]}`;
}

// "Dirigit per Eloi Rodés" — the credit shown beside a single photobook photo.
export function directedByLine(directors: string[], locale: Locale): string {
  return `${t(ui.project.directedBy, locale)} ${joinNames(directors, locale)}`;
}

// "Productor, dirigit per Eloi Rodés": the role I held, then who directed it.
export function creditLine(role: string, director: string | undefined, locale: Locale): string {
  const label = roleLabel(role, locale);
  if (!director) return label;
  return `${label}, ${t(ui.project.directedBy, locale).toLowerCase()} ${director}`;
}

const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const upperFirst = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// What Èric did on a project, as a phrase: "produït per Èric Camacho" when he
// produced it, otherwise his actual role ("cap de producció: Èric Camacho").
export function producerCredit(role: string, locale: Locale): string {
  if (role === "Producer") return `${t(ui.project.producedBy, locale)} Èric Camacho`;
  return `${lowerFirst(roleLabel(role, locale))}: Èric Camacho`;
}

export interface ProjectInfo {
  title: string;
  type: string;
  role: string;
  director?: string;
  artist?: string;
  stillDirectors?: string[][];
}

// Everyone credited with directing: the project's director, or — for a
// photobook — each photo's director, once.
function directorNames(p: ProjectInfo): string[] {
  if (p.director) return [p.director];
  return [...new Set((p.stillDirectors ?? []).flat())];
}

const MAX_DESCRIPTION = 158;

// A unique <meta name="description"> for a project page, with the names people
// search for: "El Refugi: curtmetratge, dirigit per Àiman Fina. Produït per
// Èric Camacho. Martín, un home retret…" — the synopsis fills what's left.
export function projectDescription(p: ProjectInfo & { synopsis?: Dict }, locale: Locale): string {
  const names = directorNames(p);
  const forWho = p.artist ? ` ${lowerFirst(t(ui.project.for, locale))} ${p.artist}` : "";
  const directed = names.length ? `, ${lowerFirst(t(ui.project.directedBy, locale))} ${joinNames(names, locale)}` : "";
  const head = `${p.title}: ${typeLabel(p.type, locale).toLowerCase()}${forWho}${directed}. ${upperFirst(producerCredit(p.role, locale))}.`;
  if (!p.synopsis) return head;

  const room = MAX_DESCRIPTION - head.length - 1;
  if (room < 40) return head;
  const text = t(p.synopsis, locale).replace(/\s*\n\s*/g, " ");
  const fitted = text.length <= room ? text : `${text.slice(0, room - 1).replace(/\s+\S*$/, "")}…`;
  return `${head} ${fitted}`;
}

// Alt text for a project's still: "Fotograma de Gasolina, videoclip per a Sam
// Davies" / "Fotograma de El Refugi, curtmetratge, dirigit per Àiman Fina".
export function stillAlt(p: ProjectInfo, locale: Locale): string {
  const kind = typeLabel(p.type, locale).toLowerCase();
  const who = p.artist
    ? ` ${lowerFirst(t(ui.project.for, locale))} ${p.artist}`
    : p.director
      ? `, ${lowerFirst(t(ui.project.directedBy, locale))} ${p.director}`
      : "";
  return `${t(ui.project.stillFrom, locale)} ${p.title}, ${kind}${who}`;
}

// Swaps the locale segment of a pathname — used by the language switcher to
// link to the equivalent page in another language (slugs are the same
// across locales, only the first path segment changes).
export function switchLocalePath(pathname: string, newLocale: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  if (locales.includes(segments[0] as Locale)) {
    segments[0] = newLocale;
  } else {
    segments.unshift(newLocale);
  }
  return "/" + segments.join("/") + "/";
}

export type Link = {
  id: string;
  name: { es: string; en: string } | string;
  href: string;
  isIcon?: boolean;
}

export const LINKS: Array<Link> = [
  {
    id: 'home',
    name: { es: 'Inicio', en: 'Home' },
    href: '#home',
    isIcon: true
  },
  {
    id: 'experience',
    name: { es: 'Experiencia', en: 'Experience' },
    href: '#experience',
    isIcon: false
  },
  {
    id: 'projects',
    name: { es: 'Proyectos', en: 'Projects' },
    href: '#projects',
    isIcon: false
  },
  {
    id: 'contact',
    name: { es: 'Contacto', en: 'Contact' },
    href: '#contact',
    isIcon: false
  }
]

/** Los mismos enlaces, vistos desde otra página: apuntan a la home del idioma. */
export function linksToHome(lang: 'es' | 'en'): Array<Link> {
  return LINKS.map((link) => ({
    ...link,
    href: `${import.meta.env.BASE_URL}${lang}/portfolio/${link.href}`,
  }));
}

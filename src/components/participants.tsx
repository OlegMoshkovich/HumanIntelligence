export const participants: {
  name: string;
  role: string;
  link: { label: string; href: string };
  image: string;
  imageClass?: string;
}[] = [
  {
    name: "Yasin Abbasi Yadkori",
    role: "Researcher, The AIR Lab; ex-DeepMind",
    link: {
      label: "Google Scholar",
      href: "https://scholar.google.com/citations?user=-D0EgMIAAAAJ&hl=en",
    },
    image: "/images/participant-yasin.jpg",
  },
  {
    name: "Eric Moulines",
    role: "Professor, Dean, Computing and Mathematical Sciences, MBZUAI",
    link: {
      label: "Google Scholar",
      href: "https://scholar.google.com/citations?user=_XE1LvQAAAAJ&hl=fr",
    },
    image: "/images/participant-eric.jpg",
  },
  {
    name: "Anna Aristova",
    role: "Artist and Multidisciplinary Educator",
    link: {
      label: "Website",
      href: "https://www.aristovadesign.com/",
    },
    image: "/images/participant-anna.jpg",
  },
  {
    name: "Selçuk Artut",
    role: "Artist and Researcher",
    link: {
      label: "Website",
      href: "https://selcukartut.com",
    },
    image: "/images/participant-selcuk.jpg",
  },
  {
    name: "Mina Gürsel",
    role: "Architect, Researcher",
    link: {
      label: "Website",
      href: "https://drawingmatter.org/writer/tabanlioglu-mina-gursel/",
    },
    image: "/images/participant-mina.jpg",
  },
  {
    name: "Sattar Vakili",
    role: "Professor, University College London",
    link: {
      label: "Github",
      href: "https://sattar-vakili.github.io",
    },
    image: "/images/participant-sattar.jpg",
  },
  {
    name: "Dilan Bozer",
    role: "Artist",
    link: {
      label: "Instagram",
      href: "https://www.instagram.com/dilanbozer/",
    },
    image: "/images/participant-dilan.jpg",
    imageClass: "object-[center_18%]",
  },
  {
    name: "Tolga Birdal",
    role: "Professor, Imperial College London",
    link: {
      label: "Github",
      href: "https://tolgabirdal.github.io/",
    },
    image: "/images/participant-tolga.jpg",
    imageClass: "object-[center_22%]",
  },
  {
    name: "Viktoria Sorochinski",
    role: "Artist-photographer, educator, curator",
    link: {
      label: "Website",
      href: "https://www.viktoria-sorochinski.com/",
    },
    image: "/images/participant-viktoria.jpg",
  },
  {
    name: "Arya Akhavan",
    role: "Researcher, Oxford University",
    link: {
      label: "Google Scholar",
      href: "https://scholar.google.com/citations?user=lopam2wAAAAJ&hl=en",
    },
    image: "/images/participant-arya.jpg",
  },
  {
    name: "Oleg Moshkovich",
    role: "AI Engineer, The AIR Lab",
    link: {
      label: "Github",
      href: "https://github.com/OlegMoshkovich",
    },
    image: "/images/participant-oleg.jpg",
  },
  {
    name: "Ieva Rutė",
    role: "Artist, Researcher and Traveler",
    link: {
      label: "Instagram",
      href: "https://www.instagram.com/garuda_art_of_impermanence/",
    },
    image: "/images/participant-ieva.jpg",
  },
  {
    name: "Tyler Farghly",
    role: "Researcher, Sierra, Paris",
    link: {
      label: "Website",
      href: "https://tylerkf.github.io/",
    },
    image: "/images/participant-tyler.jpg",
  },
  {
    name: "Aysegul Akyuz",
    role: "Somatic & Movement Artist",
    link: {
      label: "Instagram",
      href: "https://www.instagram.com/aysegulakyuzz",
    },
    image: "/images/participant-aysegul.jpg",
    imageClass: "object-[center_30%]",
  },
  {
    name: "Mk Yurttaş",
    role: "Artist and Researcher",
    link: {
      label: "Website",
      href: "https://mkyurttas.com/",
    },
    image: "/images/participant-mk.jpg",
  },
  {
    name: "Onur Nevşehir",
    role: "Musician / Composer",
    link: {
      label: "Instagram",
      href: "https://www.instagram.com/onurnevsehir/",
    },
    image: "/images/participant-onur.jpg",
  },
  {
    name: "Artun Demirsoy",
    role: "Architect",
    link: {
      label: "Instagram",
      href: "https://www.instagram.com/artundemirsoy/",
    },
    image: "/images/participant-artun.jpg",
  },
];

function PersonCard({
  person,
  compact = false,
}: {
  person: (typeof participants)[number];
  compact?: boolean;
}) {
  return (
    <>
      <div
        className={
          compact
            ? "relative size-[163px] overflow-hidden"
            : "relative aspect-square w-full overflow-hidden"
        }
      >
        <img
          src={person.image}
          alt={person.name}
          className={`absolute inset-0 h-full w-full object-cover ${person.imageClass ?? ""}`}
        />
      </div>
      <h3
        className={
          compact
            ? "mt-2 text-[12px] leading-normal font-bold"
            : "mt-3 text-[16px] leading-normal font-bold"
        }
      >
        {person.name}
      </h3>
      {person.role ? (
        <p
          className={
            compact
              ? "text-[10px] leading-normal font-light italic"
              : "text-[14px] leading-normal font-light italic"
          }
        >
          {person.role}
        </p>
      ) : null}
      <a
        href={person.link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={
          compact
            ? "text-[10px] leading-normal font-light text-accent italic underline"
            : "text-[14px] leading-normal font-light text-accent italic underline"
        }
      >
        {person.link.label}
      </a>
    </>
  );
}

export function Participants() {
  return (
    <div>
      <ul className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-2 lg:hidden">
        {participants.map((person) => (
          <li key={person.name} className="w-[163px] shrink-0">
            <PersonCard person={person} compact />
          </li>
        ))}
      </ul>
      <ul className="hidden grid-cols-4 gap-x-6 gap-y-12 lg:grid">
        {participants.map((person) => (
          <li key={person.name}>
            <PersonCard person={person} />
          </li>
        ))}
      </ul>
    </div>
  );
}

import { useEffect, useState } from "react";

/* ---------------------------------------------------------------------
   DESIGN REEL: two rows of your designs sliding in opposite directions.
   Hover to pause, click to enlarge. Images live in public/images/designs/.
   To add a design: copy one block below, change src/title/alt/w/h.
   w and h are the picture's width and height in pixels.
   --------------------------------------------------------------------- */
const DESIGNS = [
  {
    "src": "/images/designs/design-01.jpg",
    "title": "Youth rally poster",
    "alt": "Poster for an April youth rally at Everlasting Kingdom Church",
    "w": 1000,
    "h": 1000
  },
  {
    "src": "/images/designs/design-02.jpg",
    "title": "Sunday fellowship poster",
    "alt": "Poster titled Obedience in Prayers for a Sunday fellowship",
    "w": 1000,
    "h": 1000
  },
  {
    "src": "/images/designs/design-03.jpg",
    "title": "NET @45 merchandise",
    "alt": "Merchandise poster showing hoodies, caps, t-shirts, vests and tote bags for NET at 45",
    "w": 1000,
    "h": 1000
  },
  {
    "src": "/images/designs/design-04.jpg",
    "title": "Land for sale advert",
    "alt": "Social media advert for land for sale near Nairobi",
    "w": 1000,
    "h": 1000
  },
  {
    "src": "/images/designs/design-05.jpg",
    "title": "Stewardship of Time",
    "alt": "Poster for a Christian Union midweek service titled Stewardship of Time",
    "w": 1000,
    "h": 1000
  },
  {
    "src": "/images/designs/design-06.jpg",
    "title": "Twin book launch",
    "alt": "Poster for a twin book launch on 31 May",
    "w": 1000,
    "h": 1000
  },
  {
    "src": "/images/designs/design-07.jpg",
    "title": "Aberdare and Karuru hike",
    "alt": "Poster for a hiking trip to Aberdare and Karuru",
    "w": 991,
    "h": 1000
  },
  {
    "src": "/images/designs/design-08.jpg",
    "title": "Foundations of Modern Speaking",
    "alt": "Poster for a public speaking training programme",
    "w": 1000,
    "h": 1000
  },
  {
    "src": "/images/designs/design-09.jpg",
    "title": "Father's Day greeting",
    "alt": "Happy Father's Day greeting graphic",
    "w": 1000,
    "h": 1000
  },
  {
    "src": "/images/designs/design-10.jpg",
    "title": "The Heart of Discipleship",
    "alt": "Poster for a Sunday service titled The Heart of Discipleship",
    "w": 1000,
    "h": 1000
  },
  {
    "src": "/images/designs/design-11.jpg",
    "title": "Happy New Week",
    "alt": "Happy new week graphic for a real estate company",
    "w": 991,
    "h": 1000
  },
  {
    "src": "/images/designs/design-12.jpg",
    "title": "Network logo",
    "alt": "Logo for the Africa Public Sector Human Resource Practitioners Network, Kenya Chapter",
    "w": 1000,
    "h": 1000
  },
  {
    "src": "/images/designs/design-13.jpg",
    "title": "Book cover mockup",
    "alt": "Mockup of the book The Hidden Threads",
    "w": 1000,
    "h": 666
  },
  {
    "src": "/images/designs/design-14.jpg",
    "title": "Kingdom Life Literature logo",
    "alt": "Kingdom Life Literature logo",
    "w": 1000,
    "h": 1000
  },
  {
    "src": "/images/designs/design-15.jpg",
    "title": "Customer Service Week",
    "alt": "Customer service week graphic for a real estate company",
    "w": 1000,
    "h": 1000
  },
  {
    "src": "/images/designs/design-16.jpg",
    "title": "Mind Unclouded cover",
    "alt": "Book cover design for Mind Unclouded",
    "w": 666,
    "h": 1000
  },
  {
    "src": "/images/designs/design-17.jpg",
    "title": "Happy New Month",
    "alt": "Happy new month graphic for a real estate company",
    "w": 1000,
    "h": 1000
  },
  {
    "src": "/images/designs/design-18.jpg",
    "title": "NET @45 hoodies",
    "alt": "Merchandise poster for NET at 45 hoodies",
    "w": 1000,
    "h": 1000
  }
];

type Design = (typeof DESIGNS)[number];

export default function DesignReel() {
  const [open, setOpen] = useState<Design | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const half = Math.ceil(DESIGNS.length / 2);
  const rows = [
    { items: DESIGNS.slice(0, half), cls: "reel-a" },
    { items: DESIGNS.slice(half), cls: "reel-b" },
  ];
  const mask = "linear-gradient(to right, transparent, black 6%, black 94%, transparent)";

  return (
    <section id="reel" aria-label="Design in motion" className="py-20">
      <style>{`
        .reel-track{display:flex;width:max-content;gap:1.25rem;padding-right:1.25rem;animation:reel-move 80s linear infinite}
        .reel-b .reel-track{animation-direction:reverse;animation-duration:95s}
        .reel-row:hover .reel-track,.reel-row:focus-within .reel-track{animation-play-state:paused}
        @keyframes reel-move{to{transform:translateX(-50%)}}
        @media (prefers-reduced-motion:reduce){
          .reel-track{animation:none}
          .reel-row{overflow-x:auto}
          .reel-dup{display:none}
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-5">
        <div data-rv>
          <h2 className="font-display text-4xl font-bold text-navy md:text-5xl">Design in motion</h2>
          <svg aria-hidden viewBox="0 0 220 16" className="mt-3 h-4 w-56">
            <path className="draw" pathLength={1} d="M3 10 C40 0 70 18 110 8 S180 3 217 9" fill="none" stroke="#FF9900" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
        </div>
        <p className="mt-4 max-w-xl text-neutral-700">
          Posters, brand identities, merchandise and social media graphics. Hover to pause, click to enlarge.
        </p>
      </div>

      <div className="mt-10 space-y-5">
        {rows.map((row) => (
          <div key={row.cls} className={`reel-row ${row.cls} overflow-hidden`} style={{ maskImage: mask, WebkitMaskImage: mask }}>
            <div className="reel-track">
              {[0, 1].map((copy) =>
                row.items.map((d) => (
                  <button
                    key={`${copy}-${d.src}`}
                    type="button"
                    onClick={() => setOpen(d)}
                    aria-label={`Enlarge: ${d.title}`}
                    aria-hidden={copy === 1 || undefined}
                    tabIndex={copy === 1 ? -1 : 0}
                    className={`${copy === 1 ? "reel-dup " : ""}shrink-0 border border-navy/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange hover:shadow-[6px_6px_0_#FF9900] focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange`}
                  >
                    <img src={d.src} alt={copy === 1 ? "" : d.alt} width={d.w} height={d.h} loading="lazy" className="block h-56 w-auto md:h-64" />
                  </button>
                )),
              )}
            </div>
          </div>
        ))}
      </div>

      {open && (
        <div role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)} className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4">
          <figure onClick={(e) => e.stopPropagation()} className="relative max-h-full">
            <img src={open.src} alt={open.alt} className="max-h-[85vh] w-auto max-w-full" />
            <figcaption className="mt-3 text-center text-white">{open.title}</figcaption>
            <button type="button" autoFocus onClick={() => setOpen(null)} aria-label="Close" className="absolute -right-3 -top-3 bg-orange px-3 py-1 font-bold text-ink">X</button>
          </figure>
        </div>
      )}
    </section>
  );
}

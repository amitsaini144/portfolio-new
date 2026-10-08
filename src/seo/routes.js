// Per-route SEO metadata. Used at build time (vite.config.js) to emit a
// static HTML file per route, and at runtime (RouteMeta) to keep tags in sync.
export const SITE_URL = "https://www.amit144.com";

export const ROUTE_META = {
  "/": {
    title: "Amit Saini — Full-Stack Developer",
    description:
      "Full-stack developer with 2 years of experience shipping production SaaS across FinTech and real-time Voice AI. Backend: Python, FastAPI, Node.js. Frontend: React.js, Next.js, React Native, TypeScript.",
  },
  "/About": {
    title: "About — Amit Saini",
    description:
      "About Amit Saini: background, credentials, tech stack and tools used to build production SaaS across FinTech and real-time Voice AI.",
  },
  "/Project": {
    title: "Projects — Amit Saini",
    description:
      "Projects by Amit Saini, full-stack developer working with React, Next.js, Node.js, Python and FastAPI.",
  },
  "/Resume": {
    title: "Resume — Amit Saini",
    description:
      "Resume of Amit Saini, full-stack developer with experience in FinTech and real-time Voice AI. View or download the PDF.",
  },
  "/Contact": {
    title: "Contact — Amit Saini",
    description:
      "Get in touch with Amit Saini, full-stack developer, for roles, freelance work or collaboration.",
  },
};

export const canonicalFor = (path) =>
  path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;

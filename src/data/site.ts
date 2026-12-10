// All site content lives here, so both design styles show the same facts.
// Items marked "CONFIRM" are listed in CLIENT-CHECKLIST.md.

const img = (name: string) => `/images/${encodeURIComponent(name)}`;
// Project photos from the firm (Google Drive, Dec 2026), cropped to 3:2 in public/images/projects/<slug>/.
const photo = (slug: string) => `/images/projects/${slug}/main.jpg`;
const gallery = (slug: string) => [1, 2, 3].map((n) => `/images/projects/${slug}/${n}.jpg`);
export const usesStandInPhotos = false;

export const firm = {
  name: "Arkitek JAS",
  nameZh: "司永安建筑师会所", // CONFIRM characters
  tagline: "Architecture · Planning · Project Management · Interior Design",
  established: "November 1991",
  registration: "T/1050 (A)/4/92",
  registrationNote: "Registered with the State and Federal Ministry of Finance, 1992",
  intro:
    "Arkitek JAS is an architectural practice in Kota Kinabalu, Sabah. Since 1991 we have designed residential, commercial, institutional and public buildings across Malaysia and Brunei.",
  emails: ["arkitekjas5796@gmail.com", "arkitekjas2@gmail.com"],
  phone: null as string | null, // CONFIRM: office phone, e.g. "+60 88-xxx xxx"
  address: [
    "Lot 30E, 2nd & 3rd Floor",
    "Damai Plaza 3, Jalan Damai Luyang",
    "88300 Kota Kinabalu",
    "Sabah, Malaysia",
  ],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Damai+Plaza+3+Luyang+Kota+Kinabalu",
  logo: "/images/arkitek-jas-logo.png",
};

export const nav = [
  { label: "Home", href: "" },
  { label: "About", href: "about" },
  { label: "Services", href: "services" },
  { label: "Projects", href: "projects" },
  { label: "Team", href: "team" },
  { label: "Contact", href: "contact" },
];

export const stats = [
  { value: "1991", label: "Established in Kota Kinabalu" },
  { value: "35", label: "Years in practice" },
  { value: "2", label: "Countries: Malaysia & Brunei" },
  { value: "38", label: "Built projects", confirm: true }, // CONFIRM
];

export const memberships = [
  { code: "PAM", name: "Pertubuhan Akitek Malaysia" },
  { code: "LAM", name: "Lembaga Arkitek Malaysia" },
  { code: "MGBC", name: "Malaysia Green Building Council" },
  { code: "IPDM", name: "Institut Perekabentuk Dalaman Malaysia" },
];

export const services = [
  {
    num: "01",
    title: "Architectural Design",
    summary:
      "From the first site visit to approved drawings, for homes, shops, schools and public buildings.",
    items: [
      "Site study and design brief",
      "Concept design with 3D views",
      "Building plan submission to the local authority (DBKK and district councils)",
      "Detailed drawings and tender documents",
    ],
  },
  {
    num: "02",
    title: "Planning",
    summary: "Land and layout planning that balances use, access and future growth.",
    items: [
      "Feasibility studies for land and development",
      "Layout and master planning",
      "Planning permission submissions",
      "Subdivision and township layouts",
    ],
  },
  {
    num: "03",
    title: "Project Management",
    summary: "We stay with the project on site until the building is handed over.",
    items: [
      "Tender and contractor appointment",
      "Site meetings and inspections",
      "Cost and programme monitoring with the consultants",
      "Handover and Certificate of Fitness for Occupation (CF)", // CONFIRM term
    ],
  },
  {
    num: "04",
    title: "Interior Design",
    summary: "Interiors planned together with the building, not added afterwards.",
    items: [
      "Space planning and layouts",
      "Materials, finishes and lighting",
      "Joinery and built-in furniture drawings",
      "3D interior views",
    ],
  },
];

// The usual stages of a building project in Malaysia. CONFIRM wording with the firm.
export const process = [
  { title: "Brief and site visit", text: "We meet you, visit the site and agree what the building needs to do." },
  { title: "Concept design", text: "Sketches, layouts and 3D views, revised with you until the plan is right." },
  { title: "Approvals", text: "Building plans prepared and submitted to the local authority." },
  { title: "Tender", text: "Detailed drawings and documents, then help choosing the contractor." },
  { title: "Construction", text: "Regular site inspections and meetings until the building is complete." },
  { title: "Handover", text: "Final inspections, the occupation certificate and handover of the keys." },
];

export type Project = {
  slug: string;
  num: string;
  title: string;
  location: string;
  type: string;
  status: string;
  year: string | null;
  image: string;
  gallery: string[];
  summary: string;
  description: string;
  specs: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    slug: "layang-layang",
    num: "01",
    title: "Layang Layang, Mount Kinabalu",
    location: "Mount Kinabalu, Ranau, Sabah",
    type: "Mountain facility",
    status: "Completed", // CONFIRM
    year: null, // CONFIRM
    image: photo("layang-layang"),
    gallery: gallery("layang-layang"),
    summary:
      "A two-storey mountain lodge and climbers' rest stop, raised on steel columns over steep ground.",
    description:
      "Built in the mist belt of Mount Kinabalu, the facility stands on light steel stilts with stepped boardwalks, so it disturbs the steep slope as little as possible while sheltering climbers from wind and rain.",
    specs: [
      { label: "Type", value: "Mountain lodge and rest station" },
      { label: "Structure", value: "Raised steel frame, pitched roof" },
    ],
  },
  {
    slug: "ipg-gaya",
    num: "02",
    title: "IPG Kampus Gaya",
    location: "Kota Kinabalu, Sabah", // CONFIRM
    type: "Institutional",
    status: "Completed", // CONFIRM
    year: null, // CONFIRM
    image: photo("ipg-gaya"),
    gallery: gallery("ipg-gaya"),
    summary:
      "Buildings for a teacher training campus: a multi-storey administration block, a main hall and auditorium, and a glass-roofed plaza.",
    description:
      "A multi-storey administration block with patterned wall panels and a deep entrance canopy, a main hall and auditorium (Dewan Besar & Auditorium) with a timber sports floor, stage and upper gallery, and a daylit open plaza under a glazed roof that links the teaching spaces.",
    specs: [
      { label: "Type", value: "Teacher training campus buildings" },
      { label: "Key spaces", value: "Administration block, main hall and auditorium, open plaza" },
    ],
  },
  {
    slug: "makmal-veterinar-kinarut",
    num: "03",
    title: "Makmal Veterinar Kinarut",
    location: "Kinarut, Papar, Sabah",
    type: "Institutional",
    status: "Completed", // CONFIRM
    year: null, // CONFIRM
    image: photo("makmal-veterinar-kinarut"),
    gallery: gallery("makmal-veterinar-kinarut"),
    summary:
      "A two-storey veterinary laboratory with a covered drop-off, sun-shading screens and organised parking.",
    description:
      "A purpose-built laboratory for the Sabah Veterinary Services Department, finished in white render with maroon trim. Vertical screens shade the main wall, a deep covered porch shelters the entrance, and a guard house controls the gate.",
    specs: [
      { label: "Type", value: "Veterinary laboratory" },
      { label: "Client", value: "Jabatan Perkhidmatan Veterinar Sabah" }, // CONFIRM OK to name
      { label: "Key features", value: "Covered drop-off, sun-shading screens" },
    ],
  },
  {
    slug: "dewan-sk-rancha-rancha",
    num: "04",
    title: "Dewan SK Rancha-Rancha",
    location: "Rancha-Rancha, Labuan", // CONFIRM
    type: "School hall",
    status: "Completed", // CONFIRM
    year: null, // CONFIRM
    image: photo("dewan-sk-rancha-rancha"),
    gallery: gallery("dewan-sk-rancha-rancha"),
    summary:
      "A school multi-purpose hall and covered court with louvred screens for cross-ventilation.",
    description:
      "An open-sided school hall and covered court. Louvred screens let breezes and daylight through while keeping out sun and rain, so pupils can use it all day.",
    specs: [
      { label: "Type", value: "School hall and covered court" },
      { label: "Key features", value: "Louvre screens, covered court" },
    ],
  },
  {
    slug: "matunggong",
    num: "05",
    title: "Matunggong Shoplots",
    location: "Matunggong, Kudat, Sabah",
    type: "Commercial",
    status: "Completed", // CONFIRM
    year: null, // CONFIRM
    image: photo("matunggong"),
    gallery: gallery("matunggong"),
    summary:
      "A single-storey row of shoplots with deep eaves, shaded walkways and forecourt parking.",
    description:
      "Shoplots arranged around an open forecourt, with deep roof overhangs against tropical rain, raised roof vents for natural airflow, and clear covered walkways for shoppers.",
    specs: [
      { label: "Type", value: "Single-storey shoplots" },
      { label: "Key features", value: "Deep eaves, clerestory roof vents" },
    ],
  },
  {
    slug: "sk-sook-keningau",
    num: "06",
    title: "SK Sook, Keningau",
    location: "Sook, Keningau, Sabah", // CONFIRM
    type: "School",
    status: "Completed", // CONFIRM
    year: null, // CONFIRM
    image: photo("sk-sook-keningau"),
    gallery: gallery("sk-sook-keningau"),
    summary:
      "Single-storey school blocks linked by covered walkways, with a large open-sided hall under a steel roof.",
    description:
      "Low classroom and office blocks in pale blue and green, joined by covered walkways so pupils stay dry between buildings. A large open-sided hall under exposed steel roof trusses gives shade and airflow for assemblies and events.",
    specs: [
      { label: "Type", value: "Primary school buildings" },
      { label: "Key features", value: "Covered walkways, open-sided steel-roof hall" },
    ],
  },
  {
    slug: "andrew-liaw-house",
    num: "07",
    title: "Andrew Liaw House",
    location: "Sabah", // CONFIRM town
    type: "Residential",
    status: "Completed", // CONFIRM
    year: null, // CONFIRM
    image: photo("andrew-liaw-house"),
    gallery: gallery("andrew-liaw-house"),
    summary:
      "A five-storey private residence on a terraced hillside lot, with balconies on every floor and deep eaves.",
    description:
      "A multi-storey house set above a stone retaining wall. Each floor opens onto a balcony, wide eaves shade the upper rooms, and timber-tone panels and a slatted boundary fence warm the white walls.",
    specs: [
      { label: "Type", value: "Private residence" },
      { label: "Key features", value: "Balconies on each floor, deep eaves" },
    ],
  },
];

export type Person = {
  id: string;
  name: string;
  role: string;
  credentials: string | null;
  department: string;
  photo: string | null;
  bio: string;
  focus: string;
  featured: boolean;
};

export const team: Person[] = [
  {
    id: "principal",
    name: "Ar. Soo Joow Aon",
    role: "Principal Architect",
    credentials:
      "B.A. (Arch) Hons, B.Arch. Hons (University of Liverpool), APAM, RIBA, MIID",
    department: "Principal",
    photo: null,
    bio: "Founded Arkitek JAS in 1991, after serving as Project Architect for the B$150 million Universiti Brunei Darussalam campus (1986–1990), coordinating three architectural firms and a team of consultants. Work since then spans mosques, hospitals, resorts, shopping complexes, offices, schools, housing, banks and town planning.",
    focus: "Design direction, authority submissions, client relationships",
    featured: true,
  },
  {
    id: "junaidi",
    name: "Junaidi Johari",
    role: "Associate Architect",
    credentials: "Bachelor of Architecture",
    department: "Design",
    photo: null,
    bio: "Works alongside the Principal on design development and project delivery, coordinating the engineering consultants and guiding projects from feasibility to site handover.",
    focus: "Design leadership and project delivery",
    featured: true,
  },
  {
    id: "abdussalam",
    name: "Muhammad Abdussalam Bin Khalib",
    role: "Assistant Architect",
    credentials: "B.Sc. Architecture Studies",
    department: "Design",
    photo: null,
    bio: "Prepares architectural drawings, technical details and submission packages for residential, commercial and institutional projects.",
    focus: "Drawings, detailing and submissions",
    featured: false,
  },
  {
    id: "cindy",
    name: "Cindy Bill M. Junius",
    role: "Draughting Technician",
    credentials: null,
    department: "Technical",
    photo: null,
    bio: "Produces the CAD working drawings, plan revisions and detail sheets used for authority submissions, tender and construction.",
    focus: "CAD drawings and technical detailing",
    featured: false,
  },
  {
    id: "louisa",
    name: "Louisa - Amanda Soo Li Mei",
    role: "Personal Assistant / Administration",
    credentials: "B.A. Business Administration",
    department: "Administration",
    photo: null,
    bio: "Runs the office: scheduling, client correspondence and project records.",
    focus: "Scheduling, correspondence and records",
    featured: false,
  },
];

export const initials = (name: string) =>
  name
    .replace(/^Ar\.\s*/, "")
    .split(/[\s-]+/)
    .filter((w) => /^[A-Z]/.test(w) && w !== "Bin")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

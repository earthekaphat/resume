export type Trip = {
  slug: string;
  city: string;
  country: string;
  dates: string;
  days: number;
  summary: string;
  // Static plan page in /public, or leave empty while the trip is still being planned.
  href: string;
  // Optional link to the plan's spreadsheet (e.g. Google Sheets).
  sheet?: string;
  cover?: { src: string; credit: string; creditHref: string };
  highlights: string[];
  // completed: already went. upcoming: decided to go (booked or not). planning: still being planned.
  status: TripStatus;
};

export type TripStatus = "upcoming" | "planning" | "completed";

// Order the groups appear in on /trips.
export const TRIP_GROUPS: { status: TripStatus; en: string; th: string; href: string }[] = [
  { status: "upcoming", en: "Upcoming", th: "ทริปที่จะไป", href: "/trips" },
  { status: "planning", en: "In plan", th: "กำลังวางแผน", href: "/trips/planning" },
  { status: "completed", en: "Completed", th: "ไปมาแล้ว", href: "/trips/completed" },
];

// Add a new trip here. Put its plan page in /public and its cover photo in /public/trips.
export const TRIPS: Trip[] = [
  {
    slug: "shanghai",
    status: "completed",
    city: "Shanghai",
    country: "China",
    dates: "2–7 Dec 2026",
    days: 6,
    summary: "Disneyland, the Bund at night, French Concession streets and a day at Haichang Ocean Park.",
    href: "/shanghai.html",
    sheet: "https://docs.google.com/spreadsheets/d/11Y28E9QhpXxgPKa1JDd7eVePFECHHu4_CLRdPii0vSc/edit?gid=383883520#gid=383883520",
    cover: {
      src: "/trips/shanghai.jpg",
      credit: "Ernest Jourdier · CC BY 4.0",
      creditHref: "https://commons.wikimedia.org/wiki/File:Bund_at_night_Shanghai.jpg",
    },
    highlights: ["Disneyland", "The Bund", "Wukang Road", "Xintiandi", "Haichang"],
  },
  {
    slug: "beijing",
    status: "upcoming",
    city: "Beijing",
    country: "China",
    dates: "19–23 Feb 2027",
    days: 5,
    summary: "Makha Bucha long weekend with friends: Universal, the Great Wall at Mutianyu, and night food streets instead of temples.",
    href: "/trips/beijing",
    cover: {
      src: "/trips/beijing.jpg",
      credit: "Lloyd Tudor · CC BY-SA 4.0",
      creditHref: "https://commons.wikimedia.org/wiki/File:The_Mutianyu_section_of_the_Great_Wall_of_China.jpg",
    },
    highlights: ["Universal Beijing", "Mutianyu Great Wall", "Guijie", "Houhai", "Sanlitun"],
  },
  {
    slug: "malapascua",
    status: "upcoming",
    city: "Malapascua",
    country: "Philippines",
    dates: "29 Apr – 6 May 2027",
    days: 8,
    summary: "Scuba diving trip: early-morning thresher shark dives and small island reefs.",
    href: "",
    highlights: ["Scuba diving", "Monad Shoal", "Thresher sharks", "Gato Island", "Kimud Shoal"],
  },
  {
    slug: "india-almaty",
    status: "upcoming",
    city: "Taj Mahal + Almaty",
    country: "India · Kazakhstan",
    dates: "24 Jul – 1 Aug 2027",
    days: 9,
    summary: "A day at the Taj Mahal on a long Delhi layover, then mountain lakes, Charyn Canyon and the Shymbulak gondola around Almaty.",
    href: "/trips/india-almaty",
    cover: {
      src: "/trips/india-almaty.jpg",
      credit: "MarcBW · CC BY-SA 3.0",
      creditHref: "https://commons.wikimedia.org/wiki/File:Taj_Mahal_Tomb_at_sunrise.JPG",
    },
    highlights: ["Taj Mahal", "Agra Fort", "Shymbulak", "Charyn Canyon", "Kolsai & Kaindy"],
  },
];

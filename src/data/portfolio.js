import {
  mdiAccountGroupOutline,
  mdiGithub,
  mdiLanguagePython,
  mdiVideoOutline,
} from "@mdi/js";

// All page content lives here so copy edits never require touching components.

export const profile = {
  name: "Francesco",
  surname: "Cataldo",
  role: "Full-stack developer · Python\u00a0&\u00a0Django",
  yoe: "5+ yrs",
  location: "Turin, Italy",
  github: "https://github.com/FraCata00",
  githubHandle: "@FraCata00",
  pypi: "https://pypi.org/user/FraCata00/",
  linkedin: "https://www.linkedin.com/in/francesco-cataldo/",
  email: "francy111200@gmail.com",
};

export const heroMeta = [
  { label: "Now", value: "Spinforward S.R.L.", href: "https://spinforward.it" },
  { label: "Focus", value: "Django · DRF · Celery · PostgreSQL" },
  { label: "Frontend", value: "Vue 3 · Nuxt 4" },
  { label: "Mobile", value: "Flutter" },
];

// Projects open the page and are written for any reader. The technical part of
// each one goes in `details`, which is closed by default.
export const projects = [
  {
    title: "One platform, from the request to the invoice",
    ctx: "Interpreting services platform · web",
    summary:
      "A hospital, a town hall or a school needs an interpreter. The platform finds one who is free, sets up the meeting in person, by video or by phone, and works out what to invoice and what to pay.",
    part: "I'm the largest contributor on the team, across the backend and the web app. Most of the billing code is mine.",
    built: [
      "Billing for customers and interpreters, with rates that change by contract.",
      "Multi-date bookings that an interpreter can accept from a phone.",
      "Contract renewal from the web app, with emails before a contract expires.",
      "In-app notifications, PDF exports and an interface in three languages.",
    ],
    stack: ["Django", "PostgreSQL", "Celery", "Nuxt 4"],
    mock: "assignments",
    note: "Private client software: this screen is redrawn, simplified on purpose, with invented data.",
    details: [
      {
        title: "Billing rules that name what is missing",
        rows: [
          {
            k: "Problem",
            v: "The amount for a meeting depends on its contract: in person or by video, on a working day, a holiday or in an emergency, by the hour or by the day, plus rounding and travel time.",
          },
          {
            k: "Constraints",
            v: "A change to a contract must not alter amounts already invoiced.",
          },
          {
            k: "Approach",
            v: "For customers, one method picks the rate and another computes the amount. If the contract has no such rate, <code>MissingRateError</code> says which one. When a customer rate changes, only completed meetings not yet invoiced are recalculated.",
          },
          {
            k: "Outcome",
            v: "A missing customer rate is logged by name, and the other meetings are still recalculated.",
          },
        ],
        caption: "Simplified example with invented names",
        code: [
          '<span class="tk">def</span> <span class="tf">recalculate</span>(contract):',
          '    <span class="tc"># amounts already invoiced are never touched</span>',
          '    <span class="tk">for</span> booking <span class="tk">in</span> contract.bookings.filter(invoice=<span class="tn">None</span>):',
          '        <span class="tk">try</span>:',
          "            booking.update_amount()",
          '        <span class="tk">except</span> <span class="tf">MissingRateError</span> <span class="tk">as</span> error:',
          '            log.warning(<span class="ts">"Booking %s skipped: %s"</span>, booking.id, error)',
        ].join("\n"),
      },
      {
        title: "Letting PostgreSQL answer the question",
        rows: [
          {
            k: "Problem",
            v: "When an interpreter accepts a meeting, the platform has to know whether they are already busy at that time.",
          },
          {
            k: "Approach",
            v: "PostgreSQL compares the time ranges with <code>tstzrange</code>, in a query that stops at the first overlap. The list of interpreters also gets availability from the database: two <code>EXISTS</code> subqueries in the main query instead of extra queries for every row.",
          },
          {
            k: "Outcome",
            v: "The check takes one query per date, however long the interpreter's history is.",
          },
        ],
      },
    ],
  },
  {
    title: "The phone rings, an interpreter answers",
    ctx: "Phone interpreting app · iOS and Android",
    summary:
      "Interpreters take calls wherever they are. The app tells them which language is needed, connects the call and keeps their history.",
    part: "I work on it with a mobile team. My focus is the interface and its tests. Colleagues built most of the calling engine and extended the call tests.",
    built: [
      "One clear screen for the whole call, from ringing to hanging up.",
      "A redesigned home, profile and call history.",
      "A user guide for interpreters.",
      "The first automated tests that place real calls on a test server.",
    ],
    stack: ["Flutter", "Dart", "Patrol"],
    mock: "phones",
    note: "Redrawn screens with invented data.",
  },
  {
    title: "From the sensor to the chart",
    ctx: "Structural monitoring platform · web",
    summary:
      "Sensors on bridges and buildings record how a structure behaves over time. The platform collects the readings, corrects them and turns them into charts that engineers can check.",
    part: "I built the core of the backend: the data model, the corrections and the first chart API. Colleagues built the web interface, the alerts, the reports and the file imports.",
    built: [
      "Chart data by sensor and period, with export to Excel.",
      "Corrections that recalculate past readings in the background.",
      "Accepted ranges, so a reading outside its limits is flagged.",
      "Import and export of sensor setups in Excel and JSON.",
    ],
    stack: ["Django", "PostgreSQL", "Celery"],
    mock: "chart",
    note: "Private client software: this screen is redrawn, simplified on purpose, with invented data.",
    details: [
      {
        title: "Charts built by the database",
        rows: [
          {
            k: "Problem",
            v: "A chart can cover several sensors over a long period, with one value for every reading.",
          },
          {
            k: "Approach",
            v: "PostgreSQL builds the series of each sensor with <code>json_agg</code>. Python only rounds the values, and <code>orjson</code> encodes the response. The same endpoint also produces the Excel file.",
          },
          {
            k: "Outcome",
            v: "A chart does not need a Django object for every reading.",
          },
        ],
      },
      {
        title: "Correcting the past without losing it",
        rows: [
          {
            k: "Problem",
            v: "When a sensor is reset, its readings from that date on need a correction, while new ones keep arriving.",
          },
          {
            k: "Approach",
            v: "A correction never overwrites the original values: corrected ones live in their own table. A Celery task recalculates them, and a new correction is refused while another is running on the same sensor. The operator chooses how it combines with later corrections.",
          },
          {
            k: "Outcome",
            v: "The recalculated values are saved all together or not at all, and the original values stay available to compare.",
          },
        ],
      },
      {
        title: "Removing indexes nobody used",
        rows: [
          {
            k: "Problem",
            v: "Five indexes on the busiest table were updated on every new reading. Were they worth it?",
          },
          {
            k: "Approach",
            v: "Production statistics showed that no query had used them in about two months. I removed them with <code>DROP INDEX CONCURRENTLY</code>, so readings could keep arriving.",
          },
          {
            k: "Outcome",
            v: "They took up more than half of the table's index space. Every new reading now needs five fewer index writes.",
          },
        ],
      },
    ],
  },
];

// Invented data for the recreated screens. Never copy names from a client.
export const mockAssignments = {
  alt: "Recreated screen of the platform: the list of today's assignments, with time, customer, language and status.",
  nav: ["Home", "Assignments", "Interpreters", "Contracts", "Billing"],
  rows: [
    { time: "09:00", who: "Riverside Hospital", lang: "Arabic", icon: mdiVideoOutline, status: "Assigned" },
    { time: "10:30", who: "Northfield Town Hall", lang: "Ukrainian", icon: mdiAccountGroupOutline, status: "Assigned" },
    { time: "12:00", who: "Oakwood Primary School", lang: "Mandarin", icon: mdiAccountGroupOutline, status: "Searching" },
    { time: "14:30", who: "Lakeside Clinic", lang: "French", icon: mdiVideoOutline, status: "Assigned" },
    { time: "16:00", who: "Harbour Legal Aid", lang: "Bengali", icon: mdiVideoOutline, status: "Assigned" },
  ],
};

export const mockPhones = {
  alt: "Recreated screens of the app: the interpreter's home with recent calls, and an incoming call for Arabic.",
  user: "Sam Taylor",
  calls: [
    { lang: "Arabic", when: "Today, 10:42", length: "12 min" },
    { lang: "French", when: "Today, 09:15", length: "7 min" },
  ],
  incoming: { lang: "Arabic", topic: "Healthcare" },
};

export const mockChart = {
  alt: "Recreated screen of the platform: a chart of two sensors over a month, with the accepted range and one reading flagged outside it.",
  nav: ["Structures", "Sensors", "Charts", "Corrections"],
  title: "North span, tilt",
  series: ["Sensor A", "Sensor B"],
  limit: "Accepted range",
  flag: "Outside range",
  ticks: ["1 May", "8 May", "15 May", "22 May", "29 May"],
};

export const toolbox = [
  {
    h: "Backend",
    items: [
      "Python",
      "Django",
      "Django REST Framework",
      "Celery",
      "Redis",
      "django-filter",
    ],
  },
  {
    h: "Data",
    items: [
      "PostgreSQL",
      "Partial indexes",
      "EXPLAIN",
      "json_agg / orjson",
    ],
  },
  {
    h: "Web & mobile",
    items: ["Vue 3", "Nuxt 4", "Vuetify", "vue-i18n", "Flutter / Dart", "Patrol"],
  },
  {
    h: "Test & ship",
    items: [
      "pytest",
      "factory_boy",
      "GitLab CI/CD",
      "Docker / Swarm",
      "Traefik · Gunicorn",
    ],
  },
];

export const openSource = [
  {
    title: "django-istat-italian-places",
    tagline: "Django app · published on PyPI · MIT",
    text: "Ships official ISTAT data for Italian regions, provinces and municipalities as ready-to-use Django models, fixtures and admin — so you don't re-import the same reference data on every project.",
    install: "pip install django-istat-italian-places",
    actions: [
      {
        label: "PyPI",
        href: "https://pypi.org/project/django-istat-italian-places/",
        icon: mdiLanguagePython,
      },
      {
        label: "GitHub",
        href: "https://github.com/FraCata00/django-istat-italian-places",
        icon: mdiGithub,
      },
    ],
  },
];

export const contacts = [
  { kind: "github", label: "@FraCata00", href: "https://github.com/FraCata00" },
  {
    kind: "pypi",
    label: "FraCata00",
    href: "https://pypi.org/user/FraCata00/",
  },
  {
    kind: "email",
    label: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    kind: "linkedin",
    label: "/in/francesco-cataldo",
    href: "https://www.linkedin.com/in/francesco-cataldo/",
  },
];

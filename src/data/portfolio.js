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
  role: "Python · Django developer",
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
      "Contract renewals, with emails before a contract expires.",
      "In-app notifications, PDF exports and an interface in three languages.",
    ],
    stack: ["Django", "PostgreSQL", "Celery", "Nuxt 4"],
    mock: "browser",
    details: [
      {
        title: "A billing engine you can reason about",
        rows: [
          {
            k: "Problem",
            v: "The fee calculation on a core model had grown into deeply nested conditionals. Adding a rule meant reading the whole branch tree, and edge cases were leaking: an <code>AttributeError</code> on null contracts and a silent overwrite where one branch quietly clobbered another's result.",
          },
          {
            k: "Constraints",
            v: "Billing is money — behaviour had to stay identical for existing contracts while the structure changed underneath. No regressions, full coverage with <code>pytest</code> + <code>factory_boy</code>.",
          },
          {
            k: "Approach",
            v: "Replaced the conditional tree with a lookup-dict dispatch keyed on the contract's billing type, raised an explicit <code>MissingRateError</code> instead of failing implicitly, and added guards for every nullable field on the path.",
          },
          {
            k: "Outcome",
            v: "Adding a billing rule is now one dictionary entry plus one test. The null-contract crash and the silent-overwrite bug are gone, and the method reads top to bottom.",
          },
        ],
        caption: "billing/models.py — Booking.compute_amount",
        code: [
          '<span class="tc"># before — a branch tree nobody wanted to touch</span>',
          '<span class="tk">def</span> <span class="tf">compute_amount</span>(self):',
          '    <span class="tk">if</span> self.contract:',
          '        <span class="tk">if</span> self.contract.kind == <span class="ts">"A"</span>:',
          '            <span class="tk">if</span> self.service: ...   <span class="tc"># and on, and on</span>',
          "",
          '<span class="tc"># after — explicit dispatch + a real error</span>',
          '<span class="tk">def</span> <span class="tf">compute_amount</span>(self):',
          '    <span class="tk">if</span> self.contract <span class="tk">is</span> <span class="tn">None</span>:',
          '        <span class="tk">raise</span> <span class="tf">MissingRateError</span>(self)',
          "    handler = self._RATE_HANDLERS.get(self.contract.kind)",
          '    <span class="tk">return</span> handler(self) <span class="tk">if</span> handler <span class="tk">else</span> self._default_rate()',
        ].join("\n"),
      },
      {
        title: "Letting PostgreSQL answer the question",
        rows: [
          {
            k: "Problem",
            v: "Checking whether an interpreter was free loaded all their assignments and compared them in Python. List pages ran extra queries for every row.",
          },
          {
            k: "Approach",
            v: "The check became a <code>tstzrange</code> overlap inside a single <code>EXISTS</code>. Per-row lookups became annotated subqueries, and list responses carry only the fields the page shows.",
          },
          {
            k: "Outcome",
            v: "Availability takes one query, however long the interpreter's history is.",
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
    part: "I work on it with a mobile team. My focus is the interface and the tests; colleagues built most of the calling engine.",
    built: [
      "One clear screen for the whole call, from ringing to hanging up.",
      "A redesigned home, profile and call history.",
      "A first-run tutorial and user guides.",
      "Automated tests that place real calls on a test server.",
    ],
    stack: ["Flutter", "Dart", "Patrol"],
    mock: "phones",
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

export const moreWork = [
  {
    title: "Charts over millions of sensor readings",
    ctx: "Industrial IoT telemetry platform · Django + PostgreSQL",
    summary:
      "Dashboards that used to time out on long periods now open.",
    details: [
      {
        rows: [
          {
            k: "Problem",
            v: "A chart endpoint backed an Apache ECharts dashboard over large time windows. Building one Python object per data point and serialising with the default JSON encoder dominated both request time and memory.",
          },
          {
            k: "Approach",
            v: "Pushed aggregation into PostgreSQL with <code>json_agg</code> so the database returns chart-ready JSON, swapped the encoder for <code>orjson</code>, and streamed the payload with <code>StreamingHttpResponse</code> instead of buffering it. Profiled with <code>EXPLAIN ANALYZE</code> and added partial + covering indexes for the hot access pattern.",
          },
          {
            k: "Outcome",
            v: "The endpoint stopped allocating per-point objects, peak memory dropped, and wide windows that previously timed out now return comfortably.",
          },
        ],
        chips: [
          "<b>json_agg</b> · aggregation in PG",
          "<b>orjson</b> · faster encode",
          "<b>StreamingHttpResponse</b> · no buffering",
          "<b>partial + covering indexes</b>",
        ],
      },
    ],
  },
  {
    title: "Correcting sensor history safely",
    ctx: "Telemetry corrections · Celery + PostgreSQL",
    summary:
      "When a sensor is recalibrated, its past readings are recalculated without disturbing the live ones.",
    details: [
      {
        rows: [
          {
            k: "Problem",
            v: "Applying an offset to a sensor means recomputing a large set of adjusted readings — a slow, write-heavy job that must not corrupt data if it runs twice or overlaps with live ingestion.",
          },
          {
            k: "Approach",
            v: "Built a Celery task chain that recomputes adjusted readings in bounded batches, takes <code>select_for_update</code> locks on the affected rows, and routes writes through custom managers. Bulk deletions run as batched raw SQL rather than one unbounded statement.",
          },
          {
            k: "Outcome",
            v: "Offset changes apply reliably under concurrent load, with predictable batch sizes instead of one giant transaction.",
          },
        ],
      },
    ],
  },
  {
    title: "A local AI that suggests sensor settings",
    ctx: "Assisted configuration · Ollama + Qwen 2.5",
    summary:
      "Operators start from a proposal instead of a blank form, and no data leaves the network.",
    details: [
      {
        rows: [
          {
            k: "Idea",
            v: "Operators were setting offset parameters by hand. I wired up a small agent running Qwen 2.5 locally through Ollama's OpenAI-compatible endpoint to read recent telemetry and propose offset values — keeping data on-prem and inference private.",
          },
          {
            k: "Outcome",
            v: "A faster first-pass configuration with no third-party API and no data leaving the network.",
          },
        ],
      },
    ],
  },
];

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
      "TimescaleDB",
      "Partial / covering indexes",
      "EXPLAIN ANALYZE",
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

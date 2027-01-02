import {
  mdiApi,
  mdiBookOpenPageVariantOutline,
  mdiGithub,
  mdiLanguagePython,
} from "@mdi/js";

// All the English content. it.js has the same exports in Italian: change them together.

// Interface text shared by all pages.
export const ui = {
  skip: "Skip to content",
  backToTop: "Back to top",
  nav: { label: "Page sections", work: "Work", toolbox: "Toolbox", oss: "Open source", about: "About", contact: "Contact" },
  menu: { label: "Menu", open: "Open menu", close: "Close menu" },
  options: "Open options",
  language: "Language",
  profiles: "Profiles",
  theme: { title: "Theme", system: "system", light: "light", dark: "dark" },
  sections: {
    projects: "Five projects",
    toolbox: "Toolbox",
    openSource: "Open source",
    about: "About me",
    how: "How it works",
    usedIn: "Where it's used",
    decisions: "Decisions",
    also: "Also on this project",
  },
  myPart: "My part",
  built: "What I built",
  readCase: "Read the case study",
  allProjects: "All projects",
  code: { show: "Show the code", hide: "Show the screen", label: "{title}: move the divider between the screen and the code", value: "{n}% code" },
  nextProject: "Next project",
  so: "So",
  details: "Technical details",
  talk: { text: "Let's {em}.", em: "talk" },
  search: {
    open: "Search",
    label: "Search the portfolio",
    placeholder: "A project, a technology, a word",
    clear: "Close the search",
    tries: ["invoices", "Flutter", "interpreters", "PostgreSQL", "Oslo"],
    try: "Try with",
    none: "No results for these words.",
    one: "1 result",
    many: "{n} results",
    kinds: { project: "Project", decision: "Decision", tool: "Toolbox", about: "About me", contact: "Contact", command: "Command" },
    // `also` has other words that find the command.
    actions: {
      light: { title: "Turn on the light", also: "light theme day white" },
      dark: { title: "Turn off the light", also: "dark theme night black" },
      system: { title: "Use the device theme", also: "automatic" },
      lang: { title: "Leggi in italiano", also: "italian language lingua" },
      email: { title: "Copy my email", also: "contact write mail address" },
    },
    copied: "Email copied.",
    notCopied: "The browser blocked the copy. The address is {email}",
  },
  colophon: { stack: "Built with", colours: "Colours" },
};

export const hero = {
  title: "Francesco builds the software behind {em} services.",
  em: "data-heavy",
  lede: "I'm a full-stack developer in Turin, mostly with Python and Django. I work on products people use every day, from the database to the web app to the phone in their hand.",
  now: "I have 5+ years of experience and work at {company}.",
  projects: "See the projects",
  drag: "Drag the divider: code on the left, what people see on the right.",
  note: "Invented code and data",
  slider: "Move the divider between the code and the chart",
  chart: "Chart with the readings of five sensors over a month. One reading is outside the limits.",
  flag: "Outside range",
  ticks: ["1 May", "8 May", "15 May", "22 May"],
};

// The short version on the home page, and the whole story in about/.
export const about = {
  text: "I built my first PC at 7, with my dad and my uncle. Today I like to follow things from the database to the screen. I work at Spinforward, on software that people use every day. I use Claude Code and its agents a lot: I study the problem, decide which way to go and review the code.",
  more: "Read my story",
};

export const story = {
  title: "About me",
  lede: "Full-stack developer in Turin, with 5+ years of experience. From a PC put together with my family to the software I work on today, and my life outside work.",
  chapters: [
    {
      when: "Age 7",
      title: "The first PC",
      text: ["I built it with my dad and my uncle. The monitor still had a cathode-ray tube. I have been fascinated by computers ever since."],
    },
    {
      when: "First year of high school",
      title: "The basics of programming",
      text: ["I first came across them at the Carlo Grassi technical school, where I studied computer science and networking."],
      tags: ["C", "Java", "Networking"],
    },
    {
      when: "After high school",
      title: "From there to work",
      text: ["I took a higher technical course to become a Cloud Specialist. In 2021 I joined Spinforward as an intern on the backend, and Python and Django became my everyday tools."],
      tags: ["Python", "Django", "Django REST framework", "PostgreSQL"],
    },
    {
      when: "Since 2024",
      title: "Years of work, until it stood on its own",
      text: [
        "The platform for interpreters took my colleagues and me years of work, mistakes included. I worked mostly on billing, bookings and notifications, from the backend to the web app.",
        "I knew it was ready when the emergency calls came in, one after the other, and the system held. It is the work I'm most proud of.",
      ],
      tags: ["Django", "PostgreSQL", "Celery", "Redis", "Nuxt", "Vuetify"],
      page: "work/interpreting-platform/",
    },
    {
      when: "Since 2026",
      title: "What is behind a chart",
      text: [
        "I like to know what is behind things, all the way to the moment you see them. That is why I'm proud of the monitoring platform too: it collects millions of readings, and they keep growing.",
        "There, one of the improvements was to take something away: five database indexes were using space, and no search needed them.",
      ],
      tags: ["Django", "PostgreSQL", "Celery", "Redis"],
      page: "work/monitoring-platform/",
    },
    {
      when: "Today",
      title: "Same screen, new way of working",
      text: [
        "I use Claude Code and its agents a lot. With them I am mostly an analyst and a code reviewer: I study the problem, decide which way to go and review the code they write.",
        "I can do it because years of experience come first: design patterns, databases, Git, Docker and the stack I use every day at work. Without them I would not know what to correct.",
        "This site is made this way too. The rules I give the agents are in its repository, and nothing goes online until I approve it.",
      ],
      tags: ["Analysis", "Code review", "Claude Code", "Agents", "AI", "MCP"],
    },
  ],
  // Songs from Francesco's own playlists, and more by Undergrunn. Link to the songs,
  // not to the playlists or the profile, which show other people.
  music: {
    title: "What's playing",
    text: "While I code, in the car, or with Oslo in mind: a few songs I love, chosen with a query, the way I know best. From Norway, Undergrunn above all.",
    choose: "Choose the songs",
    note: "Each song opens on Spotify.",
    playlists: [
      {
        label: "While I code",
        where: "playlist = 'Chill Music'",
        songs: [
          { title: "Arctic", artist: "Sleeping At Last", time: "4:52", id: "2MFSlJ5eg2bPAkjuvqvD7m" },
          { title: "Experience", artist: "Ludovico Einaudi", time: "5:15", id: "1BncfTJAWxrsxyT9culBrj" },
          { title: "It's Foggy Today", artist: "Evgeny Grinko", time: "3:05", id: "4Uo0rrBWtQx7brH49gBui7" },
          { title: "Nuvole Bianche", artist: "Ludovico Einaudi", time: "5:57", id: "3weNRklVDqb4Rr5MhKBR3D" },
          { title: "Opus 56", artist: "Dustin O'Halloran", time: "4:20", id: "28t6ZAKM9CSsiCQeLpGPDe" },
          { title: "Una Mattina", artist: "Ludovico Einaudi", time: "3:23", id: "0Dkibk70FDp6t7eOZNemNQ" },
        ],
      },
      {
        label: "In the car",
        where: "playlist = 'Roadtrip'",
        songs: [
          { title: "Freaks", artist: "Surf Curse", time: "2:27", id: "7EkWXAI1wn8Ii883ecd9xr" },
          { title: "Ride", artist: "Twenty One Pilots", time: "3:34", id: "2Z8WuEywRWYTKe1NybPQEW" },
          { title: "Safe And Sound", artist: "Capital Cities", time: "3:12", id: "6Z8R6UsFuGXGtiIxiD8ISb" },
          { title: "Somebody That I Used To Know", artist: "Gotye, Kimbra", time: "4:04", id: "1qDrWA6lyx8cLECdZE7TV7" },
          { title: "Walking On A Dream", artist: "Empire Of The Sun", time: "3:18", id: "5r5cp9IpziiIsR6b93vcnQ" },
          { title: "Wonderwall", artist: "Oasis", time: "4:18", id: "2CT3r93YuSHtm57mjxvjhH" },
        ],
      },
      {
        label: "From Norway",
        where: "country = 'Norway'",
        songs: [
          { title: "Chanel", artist: "Undergrunn", time: "3:04", id: "7j0uEJjr00KB9IzGjn8Nqc" },
          { title: "Italia", artist: "Undergrunn", time: "2:50", id: "3h2IRgTZrU4hSNCePszT23" },
          { title: "Michelin Stjerner", artist: "Undergrunn", time: "3:04", id: "4KjHgPOIsA8LlMwyAJRlfv" },
          { title: "Sannheten", artist: "Delara", time: "3:29", id: "0JOibKHNTVny3eo1PkroUu" },
          { title: "Villa Parafina", artist: "Undergrunn", time: "2:37", id: "5YnLvCOziCjEF0OMgOPeq1" },
          { title: "Zanotti", artist: "Undergrunn", time: "4:26", id: "3nT3EBnBlRgn9X00yrOLHE" },
        ],
      },
    ],
  },
  flights: {
    title: "55 flights",
    text: [
      "Between 2025 and 2026 I took 55 flights, most of them to and from Northern Europe, mainly for love.",
      "For some periods I lived in Oslo and worked remotely for Spinforward: same projects, same colleagues, a bit more snow.",
      "On the ground there's the gym, and my Opel Astra GS Line.",
    ],
    map: "Map of Europe: choose a city",
    cities: [
      { name: "Turin", at: [7.69, 45.07], home: true, when: "Home", text: "Where every trip starts." },
      { name: "Oslo", at: [10.75, 59.91], when: "2025 and 2026", text: "The city I have flown to most. For some periods it was also home, and my office." },
      { name: "Stavanger", at: [5.73, 58.97], left: true, when: "August 2025", text: "A few days on the west coast of Norway." },
      { name: "Frankfurt", at: [8.68, 50.11], stop: true, when: "Stopover", text: "On the way north." },
      { name: "Amsterdam", at: [4.9, 52.37], left: true, stop: true, when: "Stopover", text: "On the way north." },
    ],
  },
};

export const profile = {
  name: "Francesco",
  surname: "Cataldo",
  company: "Spinforward",
  companyUrl: "https://spinforward.it",
  github: "https://github.com/FraCata00",
  linkedin: "https://www.linkedin.com/in/francesco-cataldo/",
  email: "hello@francescocataldo.dev",
};

// Projects open the page and are written for any reader. The technical part of
// each one goes in `details`, which is closed by default, or in its own `page`.
export const projects = [
  {
    title: "One platform, from the request to the invoice",
    ctx: "Interpreting services platform · web",
    summary:
      "A hospital, a town hall or a school needs an interpreter. The platform finds one who is free, sets up the meeting in person, by video or by phone, and works out what to invoice the customer and what to pay the interpreter.",
    part: "I'm the largest contributor on the team, across the backend and the web app. Most of the billing code is mine.",
    built: [
      "Billing for customers and interpreters, with rates that change by contract.",
      "Multi-date bookings that an interpreter can accept from a phone.",
      "Contract renewal from the web app, with emails before a contract expires.",
      "In-app notifications, PDF exports and an interface in three languages.",
    ],
    stack: ["Django", "PostgreSQL", "Celery", "Nuxt 4"],
    mock: "assignments",
    page: "./work/interpreting-platform/",
  },
  {
    title: "The phone rings, an interpreter answers",
    ctx: "Phone interpreting app · iOS and Android",
    summary:
      "Interpreters take calls wherever they are. The app tells them which language is needed, connects the call and keeps a history of their calls.",
    part: "I work on it with a mobile team. My focus is the interface and its tests. Colleagues built most of the calling engine and extended the call tests.",
    built: [
      "One clear screen for the whole call, from ringing to hanging up.",
      "A redesigned home, profile and call history.",
      "A user guide for interpreters.",
      "The first automated tests with real calls, made by a test server to a phone.",
    ],
    stack: ["Flutter", "Dart", "Patrol"],
    mock: "phones",
    page: "./work/interpreter-app/",
  },
  {
    title: "From the sensor to the chart",
    ctx: "Structural monitoring platform · web",
    summary:
      "Sensors on bridges and buildings record how a structure behaves over time. The platform collects the readings, corrects them and turns them into charts that engineers can check.",
    part: "I built the core of the backend, the part users don't see: how readings are stored and corrected, and the first version of the service that sends data to the charts. Colleagues built the web interface, the alerts, the reports and the import of readings from files.",
    built: [
      "Chart data by sensor and period, with export to Excel.",
      "Corrections that recalculate past readings in the background.",
      "Accepted ranges, so a reading outside its limits is flagged.",
      "Import and export of sensor setups in Excel and JSON.",
    ],
    stack: ["Django", "PostgreSQL", "Celery"],
    mock: "chart",
    page: "./work/monitoring-platform/",
  },
  {
    title: "Did anyone answer?",
    ctx: "Phone recording analysis · local tool",
    summary:
      "A recorded phone call can last for hours and be mostly menus and “please hold”. This tool separates the recorded messages from what is probably a person, and shows a transcript you can listen to line by line.",
    part: "I designed and built it on my own: the audio analysis, the API, the web page, the tests and the guide.",
    built: [
      "Recorded messages found by their sound, because they repeat.",
      "A transcript that plays the recording from the line you click.",
      "Transcription and language model on the computer, with no outside services.",
    ],
    stack: ["Python", "FastAPI", "faster-whisper", "Nuxt 4"],
    mock: "recording",
    note: "Private tool: a simplified, redrawn screen. Code and data are invented.",
    page: "./work/call-recordings/",
  },
];

// The page at work/interpreting-platform/.
export const interpretingPlatform = {
  title: "One platform, from the request to the invoice",
  ctx: "Interpreting services platform · web · on the team since 2024",
  mock: "assignments",
  summary:
    "A hospital, a town hall or a school needs an interpreter. This platform takes the request, finds the interpreter, follows the meeting and works out two amounts: what the customer pays and what the interpreter earns.",
  note: "Private client software: a simplified, redrawn screen. Code and data are invented.",
  flow: {
    steps: ["Request", "Search", "Acceptance", "Meeting", "Approval"],
    results: ["Customer invoice", "Interpreter payment"],
    text: "The search starts with the best matches and widens step by step until someone accepts.",
  },
  part: "I'm the largest contributor on the team, across the backend and the web app. I wrote most of the billing, the multi-date bookings, the in-app notifications and the documentation. Colleagues built the video rooms, the emergency console, the training area and most of the phone calls.",
  decisions: [
    {
      title: "One meeting, two amounts",
      problem:
        "What the customer pays and what the interpreter earns are not based on the same minutes. In a video meeting, each one is counted on their own time in the room. Rounding, travel time and rates differ too.",
      so: "the two amounts are calculated and stored separately.",
      trade: {
        label: "The cost:",
        text: "two sets of rules to test and explain. The staff guide answers the most common question: why the two durations differ.",
      },
    },
    {
      title: "Preview and payment, one calculation",
      problem: "A customer payment adds up what the customer owes for a period. Before creating it, the staff check a preview.",
      so: "the preview and the payment use the same function. Creating the payment also links its meetings and calls to it in the same step, so later payments leave them out.",
      trade: {
        label: "The cost:",
        text: "a wrong payment is not recalculated. The staff delete it, its meetings and calls are free again, and they create a new one.",
      },
      mock: "payment",
    },
    {
      title: "Ten dates, one yes",
      problem:
        "A customer can ask for the same interpreter on several dates. Accepting only some of them would defeat the purpose.",
      so: "when an interpreter accepts, the system locks all the open dates, checks each one, then assigns them all or none. Two interpreters pressing “accept” together cannot both get the booking.",
      trade: {
        label: "What I left out:",
        text: "a separate “package” model. The dates are normal meetings that share an identifier, so billing and documents did not have to change.",
      },
    },
    {
      title: "One rule for “approved”",
      problem:
        "A phone call can be paid straight away, a meeting needs approval first, and work in a school is approved session by session.",
      so: "the rule lives in one place, and lists, filters, previews and payments all use it.",
    },
  ],
  also: [
    "Notifications without WebSockets: the web app checks for new ones every 45 seconds, which is enough here and much simpler to run.",
    "Around 300 automated tests on billing and bookings. I wrote most of the billing ones.",
    "User and developer guides, kept next to the code.",
  ],
  stack: ["Django", "Django REST framework", "PostgreSQL", "Celery", "Redis", "Nuxt 4", "Vuetify"],
  details: [
    {
      title: "Billing rules that name what is missing",
      rows: [
        {
          k: "Problem",
          v: "The amount for a meeting depends on its contract: in person or by video, on a working day, on a holiday or in an emergency, by the hour or by the day, plus rounding and travel time.",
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
        '    <span class="tk">for</span> meeting <span class="tk">in</span> contract.meetings.filter(status=<span class="ts">"completed"</span>, invoice=<span class="tn">None</span>):',
        '        <span class="tk">try</span>:',
        "            meeting.update_amount()",
        '        <span class="tk">except</span> <span class="tf">MissingRateError</span> <span class="tk">as</span> error:',
        '            log.warning(<span class="ts">"Meeting %s skipped: %s"</span>, meeting.id, error)',
      ].join("\n"),
    },
    {
      title: "Checking availability in PostgreSQL",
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
          v: "The check takes one query per date.",
        },
      ],
    },
  ],
};

// The page at work/monitoring-platform/.
export const monitoringPlatform = {
  title: "From the sensor to the chart",
  ctx: "Structural monitoring platform · web · since 2026",
  mock: "chart",
  summary:
    "Sensors on bridges and buildings record how a structure behaves over time. The platform collects the readings, corrects them and turns them into charts that engineers can check.",
  note: "Private client software: a simplified, redrawn screen. Code and data are invented.",
  flow: {
    steps: ["Sensor", "Import", "Original reading", "Correction", "Range check"],
    results: ["Charts", "Alerts"],
    text: "Saving a reading is quick. The correction and the checks run in the background.",
  },
  part: "I built the core of the backend: the data model, the corrections, the range checks and the first chart API, plus the Excel exports. Colleagues built the web interface, the alerts, the reports, the import of readings from files and the hourly and daily chart summaries.",
  decisions: [
    {
      title: "Keep the original, correct a copy",
      problem:
        "Sensors drift or get reset, so their values need correcting. But an engineer must still be able to see what the sensor really sent.",
      so: "every reading is stored twice: as it arrived, and corrected. Charts and alerts use the corrected one, and a correction never changes the original.",
      trade: {
        label: "The cost:",
        text: "twice the rows, and a short wait before a new reading appears in the charts.",
      },
    },
    {
      title: "One correction per reading",
      problem:
        "A sensor can be corrected many times over the years. If corrections added up, explaining a value would mean going through all of them.",
      so: "each reading uses at most one: the latest already in force at that moment.",
      trade: {
        label: "The cost:",
        text: "a correction with a past date can meet later ones. Whoever adds it chooses: replace them, stop at the next one, or add the new value to each.",
      },
      mock: "correction",
    },
    {
      title: "Let the database build the chart",
      problem: "A chart can cover several sensors over a long period, with one value for every reading.",
      so: "the database prepares the points of each line, and Python only rounds the values and sends them.",
      trade: {
        label: "The cost:",
        text: "hand-written SQL needs more care. The names of the measured values, such as mean or maximum, become part of the query, so both the app and the database accept only simple names.",
      },
    },
    {
      title: "Five indexes nobody used",
      problem:
        "An index makes searches faster, but every new reading has to update it. On the busiest table, production statistics showed five that no query had used in about two months.",
      so: "I removed them without stopping the incoming readings. They took up more than half of the table's index space.",
      trade: {
        label: "What I left alone:",
        text: "the columns behind them, because the API still returns them.",
      },
    },
  ],
  also: [
    "I wrote almost half of the automated tests on readings, corrections and charts.",
    "I started the team's log of technical decisions, which records why each choice was made.",
  ],
  stack: ["Django", "Django REST framework", "PostgreSQL", "Celery", "Redis"],
  details: [
    {
      title: "Finding the right correction",
      rows: [
        {
          k: "Problem",
          v: "A recalculation can cover the whole history of a sensor, and every reading needs the latest correction in force when it was recorded.",
        },
        {
          k: "Approach",
          v: "A <code>Subquery</code> finds it in the same query that loads the readings. One more query loads all the corrections, instead of one query per reading.",
        },
      ],
      caption: "Simplified example with invented names",
      code: [
        'latest = Correction.objects.filter(',
        '    sensor=<span class="tf">OuterRef</span>(<span class="ts">"sensor"</span>),',
        '    starts_at__lte=<span class="tf">OuterRef</span>(<span class="ts">"recorded_at"</span>),',
        ').order_by(<span class="ts">"-starts_at"</span>)',
        "",
        '<span class="tc"># each reading carries the id of the one correction it needs</span>',
        'readings = Reading.objects.annotate(',
        '    correction_id=<span class="tf">Subquery</span>(latest.values(<span class="ts">"pk"</span>)[:<span class="tn">1</span>]),',
        ')',
      ].join("\n"),
    },
  ],
};

// The page at work/interpreter-app/.
export const interpreterApp = {
  title: "The phone rings, an interpreter answers",
  ctx: "Phone interpreting app · iOS and Android · 2026",
  mock: "phones",
  summary:
    "Interpreters take calls wherever they are. The app tells them which language is needed, connects the call and keeps a history of their calls.",
  flow: {
    steps: ["Request", "Ringing", "Acceptance", "Conversation"],
    results: ["Call history"],
    text: "The request rings on several phones. The first interpreter to accept takes it.",
  },
  part: "I work in a mobile team, mostly on the interface, its tests and the guide. I wrote the first tests with real calls. Colleagues built most of the calling engine, and extended the tests to a closed app and a locked phone.",
  decisions: [
    {
      title: "One call, two servers",
      problem: "The app is connected to two servers, and the same call can arrive from both at the same moment.",
      so: "the first copy to arrive rings, and the other is rejected. When the second server cancels its copy, the conversation goes on.",
      trade: {
        label: "The cost:",
        text: "the app has to tell apart two copies that may have the same identifier.",
      },
    },
    {
      title: "Nothing under the finger after “Accept”",
      problem: "Someone answering in a hurry may tap twice, and the second tap could end the call.",
      so: "no button is left where “Accept” was.",
      trade: {
        label: "The cost:",
        text: "part of the screen stays empty.",
      },
    },
    {
      title: "Test with real calls, even on a locked phone",
      problem:
        "A simulated test can't tell whether the two people hear each other, or whether the phone rings when the app is closed.",
      so: "a test server calls real phones. Patrol tests the open app and checks the audio in both directions. Appium controls the phone from outside, and tests the closed app and the locked screen.",
      trade: {
        label: "The cost:",
        text: "it takes dedicated phones and a server, and the tests are slower. That's why the more unusual cases are tried on the computer first.",
      },
    },
    {
      title: "Tutorial images made by the app",
      problem: "The drawings in the tutorial still showed the old interface.",
      so: "a script draws the screens with the real components and made-up data.",
      trade: {
        label: "The cost:",
        text: "someone has to run it again when the interface changes.",
      },
    },
  ],
  also: [
    "After “Accept”, the screen shows straight away that the call is connecting.",
    "The interpreters' guide uses the same images generated by the app.",
    "When they finish, the tests close any test calls left open, so they don't disturb the next ones.",
  ],
  stack: ["Flutter", "Dart", "SIP / WebRTC", "Patrol", "Appium"],
  details: [
    {
      title: "Telling two copies of a call apart",
      rows: [
        {
          k: "Problem",
          v: "When both connections go through the same proxy, the two copies share a <code>Call-ID</code>. Cancelling the losing copy then ended the call that had been answered.",
        },
        {
          k: "Approach",
          v: "The SIP library keeps one object per copy, so the app compares the objects and not their ids. It also stores the first copy before any <code>await</code>. Otherwise two copies arriving together could both find the line free.",
        },
      ],
      caption: "Simplified example with invented names",
      code: [
        '<span class="tk">void</span> <span class="tf">onCallEvent</span>(Call call, CallState state) {',
        '  <span class="tk">final</span> isOther = current != <span class="tn">null</span> &amp;&amp; !<span class="tf">identical</span>(call, current);',
        '',
        '  <span class="tk">if</span> (state == CallState.incoming) {',
        '    <span class="tk">if</span> (isOther) <span class="tk">return</span> <span class="tf">reject</span>(call);',
        '    current = call; <span class="tc">// before any await</span>',
        '    <span class="tf">ring</span>(call);',
        '  } <span class="tk">else</span> <span class="tk">if</span> (state == CallState.ended &amp;&amp; !isOther) {',
        '    <span class="tf">closeCall</span>(); <span class="tc">// the other copy ending changes nothing</span>',
        '  }',
        '}',
      ].join("\n"),
    },
    {
      title: "Checking that both people can hear",
      rows: [
        {
          k: "Problem",
          v: "A call can look connected and still be silent in one direction.",
        },
        {
          k: "Approach",
          v: "The test server plays a tone as the customer. The test then compares the audio packets counted by the phone and by the server, before and after. It also reads the level of the sound the phone decodes, because silent packets count as packets too.",
        },
        {
          k: "Outcome",
          v: "A failed test says which direction is missing: the phone sends nothing, its audio doesn't reach the server, it receives nothing, or the tone arrives silent.",
        },
      ],
    },
  ],
};

// The page at work/call-recordings/.
export const callRecordings = {
  title: "Did anyone answer?",
  ctx: "Phone recording analysis · local tool · 2026",
  mock: "recording",
  summary:
    "A recorded phone call can last for hours and be mostly menus and “please hold”. This tool separates the recorded messages from what is probably a person, and shows a transcript you can listen to line by line.",
  note: "Private tool: a simplified, redrawn screen. Code and data are invented.",
  flow: {
    steps: ["Recording", "Sounds and pauses", "Repetitions", "Transcription", "Text check"],
    results: ["Timeline", "Transcript"],
    text: "A recorded message sounds almost the same every time. A person doesn't.",
  },
  part: "I designed and built it on my own: the audio analysis, the API, the web page, the tests and the guide.",
  decisions: [
    {
      title: "Look for repetition, not meaning",
      problem:
        "Words alone are often not enough to tell a person from a machine, and transcribing hours of audio is slow.",
      so: "the tool compares the sounds first. Anything heard twice or more is a recorded message.",
      trade: {
        label: "The cost:",
        text: "a message heard only once looks like a person. That's why “live” is always shown as an estimate, and one click plays the recording.",
      },
    },
    {
      title: "Transcribe each message once",
      problem: "Transcription is the slow part, and a switchboard can repeat the same sentence thousands of times.",
      so: "it transcribes one copy of each message, plus every unique sound. Even in a 24-hour recording, each message is transcribed once.",
      trade: {
        label: "The cost:",
        text: "a call with no repeats gains nothing.",
      },
    },
    {
      title: "When in doubt, it's a person",
      problem: "A voicemail greeting is heard only once, but its words give it away.",
      so: "a small, optional language model reads those texts. If unsure it must answer “person”, because taking a person for a recorded message is worse than the opposite.",
      trade: {
        label: "The cost:",
        text: "some recorded messages stay marked as live.",
      },
    },
    {
      title: "Recordings never leave the computer",
      problem: "A phone call can contain private conversations.",
      so: "transcription and the language model run locally, with no outside services.",
      trade: {
        label: "The cost:",
        text: "the models have to be downloaded, and speed depends on the computer.",
      },
    },
  ],
  also: [
    "The tests use synthetic audio: there are no real calls in the repository.",
    "Audio is read in chunks, so even 24 hours don't fill the memory.",
    "If the language model stops, the report still arrives, with a warning.",
  ],
  stack: ["Python", "FastAPI", "NumPy", "faster-whisper", "Ollama", "Nuxt 4"],
  details: [
    {
      title: "Comparing sounds on a bad line",
      rows: [
        {
          k: "Problem",
          v: "Two copies of a message are never identical: the line loses packets, and each copy starts at a slightly different point.",
        },
        {
          k: "Approach",
          v: "Every 50 ms of audio becomes a spectrum of 32 bands. The comparison tries shifts of up to 0.3 s and keeps the best one. It takes the median difference, so a few damaged frames don't count.",
        },
      ],
      caption: "Simplified example with invented names",
      code: [
        '<span class="tk">def</span> <span class="tf">distance</span>(a, b):  <span class="tc"># spectra: one row per 50 ms, 32 bands</span>',
        '    best = np.inf',
        '    <span class="tk">for</span> shift <span class="tk">in</span> <span class="tf">range</span>(-<span class="tn">6</span>, <span class="tn">7</span>):  <span class="tc"># up to 0.3 s</span>',
        '        x, y = a[<span class="tf">max</span>(<span class="tn">0</span>, shift):], b[<span class="tf">max</span>(<span class="tn">0</span>, -shift):]',
        '        n = <span class="tf">min</span>(<span class="tf">len</span>(x), <span class="tf">len</span>(y))',
        '        <span class="tk">if</span> n == <span class="tn">0</span>:',
        '            <span class="tk">continue</span>',
        '        frames = np.<span class="tf">abs</span>(x[:n] - y[:n]).<span class="tf">mean</span>(axis=<span class="tn">1</span>)',
        '        best = <span class="tf">min</span>(best, np.<span class="tf">median</span>(frames))  <span class="tc"># ignores a few bad frames</span>',
        '    <span class="tk">return</span> best',
      ].join("\n"),
    },
    {
      title: "A yes or no from a small model",
      rows: [
        {
          k: "Problem",
          v: "The check is meant for a small language model, with about 4 billion parameters, that may run on a CPU. Its answer must be quick, and the program must be able to read it.",
        },
        {
          k: "Approach",
          v: "The answer must match a JSON schema with two values, at <code>temperature</code> 0 and with reasoning turned off. The prompt is in the language of the transcripts. Each different text is checked once.",
        },
        {
          k: "Outcome",
          v: "It answers in seconds instead of minutes, and mistakes fewer people for recorded messages than the first version.",
        },
      ],
    },
  ],
};

const INSTALL = "pip install django-istat-italian-places";
const PACKAGE_LINKS = [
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
  {
    label: "Documentation",
    href: "https://francescocataldo.dev/django-istat-italian-places/",
    icon: mdiBookOpenPageVariantOutline,
  },
  {
    label: "Try the API",
    href: "https://djangoistat.koyeb.app",
    icon: mdiApi,
  },
];

export const italianPlaces = {
  title: "Every Italian municipality, in\u00a0one\u00a0command",
  ctx: "Open source · Django package on PyPI · since 2023",
  mock: "places",
  summary:
    "Almost every Italian business app needs regions, provinces and municipalities. This package brings the official data from ISTAT, the national statistics office, into a Django project, with search and an API ready to use.",
  install: INSTALL,
  actions: PACKAGE_LINKS,
  search: {
    label: "Search for a municipality",
    placeholder: "Type an Italian name, like Roma",
    clear: "Clear the search",
    tries: ["roma", "ate", "ago", "asco", "engo"],
    hint: "Many names tell you where they are: “ate” is mostly in Lombardy. Select a dot to see its name.",
    all: "{n} municipalities, one dot each",
    many: "{n} municipalities.",
    region: "Most common region: {region}, {share}%",
    first: "The first {rows} of {n}",
    loading: "Loading the municipalities…",
    none: "No municipality with this name.",
    failed: "The map could not load. Reload the page to try again.",
    map: "Map of Italy made of one dot for each municipality. The ones found by the search are lit.",
    source: "The names are those of the package. The positions on the map come from the boundaries published by ISTAT (CC BY 4.0) and are not in the package.",
  },
  runs: "Real output of the command, shortened. It is in Italian.",
  api: {
    title: "The same search, from the API",
    text: "The package also adds the web addresses to search regions, provinces and municipalities. This one searches for “roma”.",
    note: "The first result, with its main fields.",
  },
  flow: {
    steps: ["ISTAT file", "Import command", "Database"],
    results: ["Admin", "API"],
    text: "One command downloads the list and saves it. The same command updates it.",
  },
  usedIn: {
    text: "It is in production in two company applications.",
    apps: [
      { name: "A platform for interpreting services", use: "Provinces and municipalities of customers, interpreters and jobs." },
      { name: "An order and shipping system", use: "Provinces of orders and warehouses, and their codes for couriers." },
    ],
  },
  part: "I designed, wrote and published it, and I maintain it. A colleague added the filter of municipalities by province.",
  decisions: [
    {
      title: "An import you can safely repeat",
      problem: "Municipalities change: they merge, or change name, province or even code, as in Sardinia in 2026.",
      so: "the import looks for each one by its ISTAT code and, if that is new, by the previous one. It updates the existing ones and adds the new ones. If something goes wrong, nothing changes.",
      trade: {
        label: "The cost:",
        text: "abolished municipalities and provinces stay in the database, to be handled by hand.",
      },
    },
    {
      title: "A read-only API",
      problem: "The data belongs to ISTAT, not to whoever uses it.",
      so: "the API can search and filter, not edit.",
      trade: {
        label: "The cost:",
        text: "corrections go through the admin, and the next import overwrites them.",
      },
    },
    {
      title: "Keep the original row too",
      problem: "The ISTAT file has more columns than most projects need.",
      so: "each municipality keeps its full row, including for example the land registry code.",
      trade: {
        label: "The cost:",
        text: "the database takes more space.",
      },
    },
  ],
  also: [
    "The tests run on Python 3.10 to 3.14 and Django 4.2, 5.2, 6.0 and 6.1.",
    "Search puts shorter names first: “roma” finds Rome straight away.",
    "The public API is a second open source project, with Docker and a page to try every request.",
  ],
  stack: ["Python", "Django", "Django REST framework", "django-filter", "pytest", "GitHub Actions"],
  details: [
    {
      title: "Updating thousands of rows with few queries",
      rows: [
        {
          k: "Problem",
          v: "The file has almost 8,000 municipalities. Looking up and saving them one by one would take thousands of queries.",
        },
        {
          k: "Approach",
          v: "One query loads the existing rows, indexed by ISTAT code. A municipality with a new code is found by the previous one, which is a column of the file. The new ones go through <code>bulk_create</code> and the others through <code>bulk_update</code>, 500 at a time, inside <code>transaction.atomic</code>.",
        },
        {
          k: "Outcome",
          v: "Existing rows keep their primary key, so the foreign keys of the host project stay valid after an update.",
        },
      ],
      caption: "Simplified from the package",
      code: [
        '<span class="tk">with</span> transaction.<span class="tf">atomic</span>():',
        '    known = {c.code: c <span class="tk">for</span> c <span class="tk">in</span> <span class="tt">Comune</span>.objects.<span class="tf">all</span>()}',
        '    new, old = [], []',
        '    <span class="tk">for</span> row <span class="tk">in</span> rows:',
        '        fields = <span class="tf">to_fields</span>(row)',
        '        comune = known.<span class="tf">get</span>(fields[<span class="ts">"code"</span>]) <span class="tk">or</span> known.<span class="tf">get</span>(row[<span class="tt">OLD_CODE</span>].<span class="tf">zfill</span>(<span class="tn">6</span>))',
        '        <span class="tk">if</span> comune <span class="tk">is</span> <span class="tk">None</span>:',
        '            new.<span class="tf">append</span>(<span class="tt">Comune</span>(**fields))',
        '            <span class="tk">continue</span>',
        '        <span class="tk">for</span> name, value <span class="tk">in</span> fields.<span class="tf">items</span>():',
        '            <span class="tf">setattr</span>(comune, name, value)',
        '        old.<span class="tf">append</span>(comune)',
        '    <span class="tt">Comune</span>.objects.<span class="tf">bulk_create</span>(new, batch_size=<span class="tn">500</span>)',
        '    <span class="tt">Comune</span>.objects.<span class="tf">bulk_update</span>(old, <span class="tt">FIELDS</span>, batch_size=<span class="tn">500</span>)',
      ].join("\n"),
    },
  ],
};

// Invented data for the recreated screens. Never copy names from a client.
export const mockPayment = {
  alt: "Recreated screen of the platform: the preview of a customer payment, with three meetings included, one left out and the total.",
  nav: ["Home", "Meetings", "Interpreters", "Contracts", "Billing"],
  active: "Billing",
  title: "Payment preview",
  period: "Riverside Hospital, 1–31 May",
  rows: [
    { day: "4 May", what: "Arabic, by video", time: "1 h", amount: "€ 40.00", included: true },
    { day: "11 May", what: "Ukrainian, in person", time: "2 h", amount: "€ 90.00", included: true },
    { day: "19 May", what: "French, by video", time: "1 h 30", amount: "€ 60.00", included: true },
    { day: "27 May", what: "Mandarin, in person", time: "1 h", amount: "€ 45.00", included: false },
  ],
  totalLabel: "Total, 3 of 4 meetings",
  total: "€ 190.00",
};

export const mockCorrection = {
  alt: "Recreated screen of the platform: a new correction for one sensor, with original and corrected values side by side and three ways to handle later corrections.",
  nav: ["Structures", "Sensors", "Charts", "Corrections"],
  active: "Corrections",
  title: "New correction",
  subtitle: "Sensor A, −0.40 mm/m from 15 May",
  columns: ["Reading", "Original", "Corrected"],
  rows: [
    { day: "13 May", original: "0.52", corrected: "0.52" },
    { day: "14 May", original: "0.49", corrected: "0.49" },
    { day: "15 May", original: "0.91", corrected: "0.51" },
    { day: "16 May", original: "0.93", corrected: "0.53" },
  ],
  question: "Later corrections",
  options: ["Replace them", "Stop at the next one", "Add this value to each"],
  selected: "Stop at the next one",
};

export const mockRecording = {
  alt: "Recreated report of a call: a timeline where one live voice stands out among the recorded messages, and the transcript below it.",
  title: "Only recorded messages after 2:10",
  file: "call.wav · 8:00",
  legend: ["Recorded message", "Live voice (estimate)"],
  rows: [
    { time: "0:00", kind: "Recorded ×12", text: "All our lines are busy. Please hold." },
    { time: "2:04", kind: "Live", text: "Hello? Is anyone there?", live: true },
    { time: "2:10", kind: "Recorded ×35", text: "For opening hours, press 1. For directions, press 2." },
  ],
};

export const realScreens = {
  note: "Real screen, in Italian; code and data are invented. © Spinforward",
  // On the case studies, where the screens have no code behind them.
  noteStudy: "Real screen, in Italian, with invented data. © Spinforward",
  rights: "The product screens belong to Spinforward or its clients. The MIT licence of this site does not cover them.",
  assignments: {
    main: "Today's meetings: time, organisation, language and status",
    second: "The list of meetings, with customer, language and interpreter",
  },
  phones: {
    main: "The home of the app and an incoming call for Arabic",
    second: "The call history and a call in progress",
  },
  chart: {
    main: "The tilt of a pier over time, with a spike on 8 December",
    second: "The table with the readings of each sensor",
  },
};

export const toolbox = [
  {
    h: "Backend",
    items: [
      "Python",
      "Django",
      "Django REST framework",
      "Celery",
      "Redis",
      "FastAPI",
    ],
  },
  {
    h: "Data",
    items: [
      "PostgreSQL",
      "NumPy",
      "faster-whisper / Ollama",
    ],
  },
  {
    h: "Web & mobile",
    items: ["TypeScript", "Vue 3", "Nuxt 4", "Vuetify", "vue-i18n", "Flutter / Dart", "Patrol"],
  },
  {
    h: "Test & ship",
    items: [
      "pytest",
      "GitLab CI/CD",
      "Docker / Swarm",
      "Traefik · Gunicorn",
      "Git",
      "Claude Code",
    ],
  },
];

export const openSource = [
  {
    title: "django-istat-italian-places",
    tagline: "Django app · published on PyPI · BSD",
    text: "Official data on Italian regions, provinces and municipalities from ISTAT, the national statistics office, as Django models with admin and API. One command imports it and keeps it up to date. It is in production in two company applications.",
    page: "./work/italian-places/",
    install: INSTALL,
    actions: PACKAGE_LINKS,
  },
];

// In the order of the query behind them.
export const contacts = [
  { kind: "Email", label: profile.email, href: `mailto:${profile.email}` },
  { kind: "GitHub", label: "@FraCata00", href: "https://github.com/FraCata00" },
  { kind: "LinkedIn", label: "/in/francesco-cataldo", href: "https://www.linkedin.com/in/francesco-cataldo/" },
  { kind: "PyPI", label: "FraCata00", href: "https://pypi.org/user/FraCata00/" },
];

// Each project owns its editorial copy, evidence and reviewed release snapshots.
// Files under public/media/projects/<slug>/ are the original project captures.
function shot(file, width, height, alt, caption) {
  return { file, width, height, alt, caption };
}

function section(heading, ...paragraphs) {
  return { heading, paragraphs };
}

function project({ repo, live, resources = [], images, releases = [], ...details }) {
  const source = `https://github.com/adithyen/${repo}`;
  const links = [{ label: 'Source on GitHub', url: source }];
  if (live) links.push({ label: 'Open website', url: live });
  if (releases.length) links.push({ label: 'All releases', url: source + '/releases' });
  for (const { label, url } of resources) {
    links.push({ label, url: url.startsWith('https://') ? url : source + url });
  }
  return {
    ...details,
    links,
    images: images.map(({ file, ...image }) => ({
      ...image,
      src: `/media/projects/${details.slug}/${file}.webp`,
    })),
    releases: releases.map(({ tag, date, assets = [], prerelease = false }) => ({
      tag,
      date,
      prerelease,
      url: `${source}/releases/tag/${tag}`,
      assets: assets.map(({ label, file }) => ({
        label,
        url: `${source}/releases/download/${tag}/${file}`,
      })),
    })),
  };
}

export const projects = [
  project({
    slug: 'nivara',
    title: 'Nivara',
    discipline: 'Civic reporting · Android',
    year: '2026',
    summary:
      'A civic reporting app that lets you describe a problem in Malayalam, Hindi or English, add a photo and follow the repair.',
    role: 'Solo developer for μLearn AppSprint at LBSITW',
    recognition: 'First place, μLearn AppSprint 2026',
    stack: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'PostGIS'],
    repo: 'Nivara-AppSprint-2026',
    resources: [
      { label: 'App walkthrough', url: '/blob/main/git%20images/Record_2026-09-15-07-18-41.mp4' },
      {
        label: 'SensorWatch and handover demo',
        url: '/blob/main/git%20images/Record_2026-09-15-07-20-27.mp4',
      },
      {
        label: 'Install via Updraft',
        url: 'https://app.getupdraft.com/getapp/c82001860c054d70b59fb766788538db',
      },
    ],
    releases: [
      {
        tag: 'v1.0.67',
        date: '14 Sep 2026',
        assets: [{ label: 'Download Android APK', file: 'nivara-v1.0.67.apk' }],
      },
    ],
    sections: [
      section(
        'A broken sign near East Fort',
        'That’s enough to describe a problem to someone who knows the neighbourhood. I wanted it to be enough to start a report, too. During the 15-day AppSprint, I built a flow that starts with a spoken description and turns it into an editable draft.',
        'The camera waits for a steady frame before capturing evidence. You can check the suggested category and location, edit the text and save the report offline if the connection drops.',
      ),
      section(
        'What happens after submission?',
        'I made the handoff visible on the same report. A field worker can attach a photo of the repair, then nearby residents can confirm the result. The map and the report history share the same underlying record.',
        'I also used proximity for lost property. The app pairs nearby reports and generates a temporary handover pass so the people involved can keep their phone numbers private.',
      ),
    ],
    images: [
      shot(
        'voice-report',
        648,
        1450,
        'Nivara voice assistant with a transcript and suggested issue details',
        'Review the transcript before filing a report.',
      ),
      shot(
        'camera-report',
        648,
        1450,
        'Nivara camera showing a road issue and a report draft',
        'The camera fills in the first pass at a category and description.',
      ),
      shot(
        'vision-settings',
        648,
        1450,
        'Vision accessibility settings with text sizes, contrast and colour choices',
        'Readers can adjust text size and contrast across the app.',
      ),
    ],
  }),
  project({
    slug: 'vibevenue',
    title: 'VibeVenue',
    discipline: 'Event operations · Web',
    year: '2026',
    summary:
      'One registration desk for campus events, from the first sign-up to the last QR scan at the door.',
    role: 'Solo developer for CSI SCT SB and μLearn SCT',
    stack: ['React', 'Vite', 'Supabase Realtime', 'PostgreSQL', 'Deno'],
    repo: 'VibeVenue',
    live: 'https://vibe-venue.vercel.app/',
    resources: [
      { label: 'Five video walkthroughs', url: '#-live-motion-demos--feature-walkthroughs' },
      { label: 'Workflow tests', url: '#-11-comprehensive-workflow-test-walkthroughs' },
    ],
    sections: [
      section(
        'One seat opens up',
        'The tricky moment at a full workshop is a cancellation. Someone has to find the next student in the queue, send a pass and make sure every volunteer has the updated list. In a spreadsheet, those are three separate jobs.',
        'I put the queue and the passes on the same registration record. A cancellation moves the next person up and triggers a confirmation email. The student sees a QR pass in the app, and the desks see the updated roster through Supabase Realtime.',
      ),
      section(
        'A team rarely arrives together',
        'A team can register as a group, but its members may arrive minutes apart. I gave volunteers a way to check in one person at a time after scanning a team pass. The organiser can then export a roster that reflects who came through the door.',
        'I recorded the registration, waitlist, promotion, export and gate-scanning flows so organisers could see each handoff before the event.',
      ),
    ],
    images: [
      shot(
        'directory',
        1440,
        810,
        'VibeVenue event directory with workshop schedules and available seats',
        'Students can compare workshops and see which events still have space.',
      ),
      shot(
        'event-desk',
        1440,
        812,
        'Event details page showing the schedule, venue and a capacity chart',
        'The event desk brings capacity and registration details together.',
      ),
    ],
  }),
  project({
    slug: 'vitalguard',
    title: 'VitalGuard',
    discipline: 'Wearable prototype · IoT',
    year: '2026',
    summary:
      'A wearable prototype for outdoor work. Our team connected a wrist display to a supervisor dashboard to explore heat alerts in the field.',
    role: 'Team IntelliSense, IEEE IoT & SDR summer internship',
    recognition: 'First place, IoT & SDR internship project competition',
    stack: ['ESP32', 'C++', 'FastAPI', 'Blynk'],
    repo: 'VitalGuard',
    resources: [{ label: 'Presentation PDF', url: '/blob/main/docs/VitalGuard_Project_Presentation.pdf' }],
    sections: [
      section(
        'Two people, two screens',
        'A worker on a construction site needs a short, readable alert. A supervisor needs enough context to decide when to check in. We designed VitalGuard around those two views of the same prototype.',
        'I worked with Blesson Mathews and Muhammed Rizwan Y as Team IntelliSense during the IEEE summer internship. Our bench demonstration brought the sensor hardware, wrist display and remote dashboard together.',
      ),
      section(
        'The return path',
        'The ESP32 collected readings from the optical and temperature sensors. We used a small OLED for local feedback and Blynk for the remote view. The dashboard could also send a rest prompt back to the wearable.',
        'Our demonstration focused on that round trip, from a sensor reading on the bench to a visible prompt on the device. The project won first place in the internship competition.',
      ),
    ],
    images: [
      shot(
        'workbench',
        1024,
        768,
        'VitalGuard breadboard wired to an ESP32 beside a laptop running Blynk',
        'Testing the sensor assembly alongside the supervisor dashboard.',
      ),
      shot(
        'award',
        768,
        1024,
        'Team IntelliSense receiving the first-place award at the IEEE internship competition',
        'Our team at the internship project presentation.',
      ),
    ],
  }),
  project({
    slug: 'gradecraft',
    title: 'GradeCraft',
    discipline: 'Academic planning · Web',
    year: '2026',
    summary:
      'A semester planner for KTU’s 2024 scheme that compares grade scenarios across all eight semesters.',
    role: 'Solo developer',
    stack: ['TypeScript', 'Next.js', 'React'],
    repo: 'GradeCraft',
    live: 'https://gradecraft.adithyen.me/',
    sections: [
      section(
        'How much does one course change?',
        'Every time I tried a different grade combination, I had to re-enter course names and credit weights. I started GradeCraft with the subjects from my own curriculum, including the pass/fail courses.',
        'The planner accepts grades or marks. It keeps completed semesters in the calculation while I change estimates for the courses ahead.',
      ),
      section(
        'Keep both versions',
        'I wanted to compare an ambitious plan with a more conservative one and come back to either of them. Named scenarios keep those choices separate. The semester chart shows how each plan moves the cumulative average towards a target.',
      ),
    ],
    images: [
      shot(
        'forecast',
        1024,
        534,
        'GradeCraft plan showing a cumulative average, goal and eight semester columns',
        'A saved scenario and its projected cumulative average.',
      ),
      shot(
        'course-plan',
        986,
        311,
        'Course entries with credits and grade selections for one semester',
        'Course-level edits feed into the semester forecast.',
      ),
    ],
  }),
  project({
    slug: 'wakeup-buddy',
    title: 'WakeUP-Buddy',
    discipline: 'Commuter alarm · Android',
    year: '2026',
    summary: 'A location alarm for bus and train rides that wakes you when your stop is close.',
    role: 'Solo developer',
    stack: ['Flutter', 'Dart', 'Riverpod', 'Ola Maps'],
    repo: 'WakeUP-Buddy',
    releases: [
      {
        tag: 'v0.6.18',
        date: '19 Oct 2026',
        assets: [{ label: 'Download Android APK', file: 'wakeup-buddy-v0.6.18.apk' }],
      },
    ],
    sections: [
      section(
        'My stop stays put. Traffic changes.',
        'On my commute, a timer meant guessing how long the bus would take. I built WakeUP-Buddy so I could pick a stop, set a distance and put my phone away.',
        'The app checks the remaining distance in the background and adapts how often it asks for a new location. When the phone enters the chosen radius, the alarm sounds and vibrates.',
      ),
      section(
        'The second trip',
        'Once the alarm worked, repeating the setup became the tedious part. I added saved places for regular journeys. The trip screen keeps the remaining distance and the alarm radius visible together, so I can check the setup at a glance.',
      ),
    ],
    images: [
      shot(
        'approaching',
        648,
        1450,
        'Orange WakeUP-Buddy alarm screen showing 147 metres remaining',
        'The alarm appears when the trip reaches the chosen radius.',
      ),
      shot(
        'arrived',
        648,
        1450,
        'WakeUP-Buddy arrival screen with a trip summary',
        'The arrival screen closes out the journey.',
      ),
    ],
  }),
  project({
    slug: 'codeinthedark',
    title: 'Code in the Dark',
    discipline: 'Contest platform · Web',
    year: '2026',
    summary:
      'A timed coding arena with autosaved drafts, hidden test cases and a live results screen for CSI SCT SB’s 11:11 Chapter 2.',
    role: 'Solo developer for CSI SCT SB',
    stack: ['TypeScript', 'Next.js'],
    repo: 'CodeInTheDark',
    live: 'https://11-11-chapter-2-codeinthedark.vercel.app/',
    releases: [{ tag: 'v44', date: '28 Sep 2026' }],
    sections: [
      section(
        'One clock for the room',
        'I built the contest around three moments the whole room shares. Everyone waits in the lobby, writes code during the same timed round and sees the results together.',
        'Participants can work in Python, C or Java. The editor saves drafts during the round so a browser refresh doesn’t cost someone their solution. Submitted code runs against sample and hidden cases.',
      ),
      section(
        'Behind the scoreboard',
        'The organisers have their own view for loading problems, managing the clock and following incoming submissions. I gave the leaderboard a staged reveal so it could double as the results screen at the venue.',
      ),
    ],
    images: [
      shot(
        'lobby',
        1440,
        810,
        '11:11 Chapter 2 contest lobby with a countdown and readiness checks',
        'The lobby gives everyone the same starting time.',
      ),
      shot(
        'arena',
        1440,
        810,
        'Coding arena with a lab attendance problem on the left and a code editor on the right',
        'The problem and editor stay side by side during a round.',
      ),
    ],
  }),
  project({
    slug: 'reimburse-me',
    title: 'ReimburseMe',
    discipline: 'Shared expenses · Web',
    year: '2026',
    summary:
      'A personal ledger for shared bills, partial repayments and the amount still outstanding for each person.',
    role: 'Solo developer',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'Supabase'],
    repo: 'reimburse-me',
    live: 'https://reimburseme.adithyen.me/',
    sections: [
      section(
        'After the bill is split',
        'The part I kept losing track of was the money that came back in pieces. A bank statement showed the original payment and a few transfers, but I still had to remember which transfer belonged to which bill.',
        'I built a ledger where I can import expenses, assign shares and record each repayment against the right person. The dashboard keeps money already in the account separate from money I’m expecting.',
      ),
      section(
        'A receipt for the conversation',
        'When someone asks how I arrived at a total, I can generate an itemised PDF for that person. A UPI QR code carries the amount into the payment app, and the ledger keeps the remaining balance visible until it’s settled.',
      ),
    ],
    images: [
      shot(
        'public-site',
        1440,
        900,
        'ReimburseMe landing page with options to sign in and explore expense tracking',
        'The public entry point for shared expenses and repayments.',
      ),
    ],
  }),
  project({
    slug: 'intellisense',
    title: 'IntelliSense',
    discipline: 'Sensor prototype · IoT',
    year: '2026',
    summary:
      'An ESP32 sensor assembly and a live dashboard called Sentinel Watch, built during my IEEE summer internship.',
    role: 'Team IntelliSense, IEEE summer internship',
    stack: ['ESP32', 'Arduino C++', 'Python', 'Flask', 'Socket.IO'],
    repo: 'IntelliSense',
    sections: [
      section(
        'From the bench to the browser',
        'The loose wires in the photograph connect a set of gas, temperature, humidity and motion sensors. For our internship project, we wanted to see how those readings changed together in a room.',
        'The ESP32 sends its measurements to a Flask application. Sentinel Watch plots the incoming data in the browser so we can watch a change on the bench appear on screen.',
      ),
      section(
        'Reading a spike in context',
        'We paired the current readings with trend lines and an incident log. During a demonstration we could go back to a particular moment, compare the channels and export the sequence for review.',
      ),
    ],
    images: [
      shot(
        'hardware',
        1024,
        768,
        'ESP32 board, breadboard and individual sensors connected by jumper wires on a wooden workbench',
        'The sensor assembly before the dashboard test.',
      ),
      shot(
        'live-monitor',
        768,
        1024,
        'Sentinel Watch running on a monitor above the connected sensor assembly',
        'Comparing the physical setup with the live browser display.',
      ),
    ],
  }),
  project({
    slug: 'snipr',
    title: 'Snipr',
    discipline: 'Link publishing · Web',
    year: '2026',
    summary:
      'A short-link tool for CSI SCT SB that pairs registration links with an event poster, title and description.',
    role: 'Solo developer for CSI SCT SB',
    stack: ['JavaScript', 'Node.js', 'Express', 'Supabase'],
    repo: 'Snipr',
    live: 'https://snipr-rose.vercel.app/',
    sections: [
      section(
        'When a link is the announcement',
        'A forwarded registration form can lose the message that explained it. I wanted someone opening a club chat to see the event name and poster even if all they received was the link.',
        'Snipr stores a short address alongside a destination and its preview metadata. I can put the event details together and check the preview before circulating the address.',
      ),
      section(
        'After registration closes',
        'I added an expiry date for temporary links and a searchable history for the organiser. That gives the club a place to find last month’s resources, see which links are active and republish a link when needed.',
      ),
    ],
    images: [
      shot(
        'entry',
        1440,
        810,
        'Snipr sign-in page with a sample link preview',
        'The signed-in workspace keeps link history with its owner.',
      ),
      shot(
        'preview',
        1260,
        480,
        'Snipr social preview showing a poster, title and short description',
        'A preview of the event card before sharing.',
      ),
    ],
  }),
  project({
    slug: 'ui-arena',
    title: 'UI Arena',
    discipline: 'Frontend challenge · Web',
    year: '2026',
    summary:
      'A 12-hour frontend challenge to recreate the Swiggy browsing, search and cart experience, organised by FOSS Club LBSITW.',
    role: 'Solo participant, 8 August 2026',
    recognition: 'Third place, UI Arena',
    stack: ['HTML', 'CSS', 'JavaScript'],
    repo: 'UI-Arena-UI-Clone-Challenge',
    live: 'https://ui-arena-ui-clone-challenge.vercel.app/',
    sections: [
      section(
        'A brief revealed at nine',
        'FOSS Club LBSITW revealed the reference site when the clock started. I had until nine that evening to study the interface and rebuild it. I started with the layout, then followed the path from a cuisine tile to a restaurant menu.',
        'The search and cart made the exercise more interesting. A selection on one screen had to carry through to the next, and the same journey had to fit on a phone.',
      ),
      section(
        'A working interaction study',
        'I connected menu choices, item quantities and a simulated checkout in JavaScript. The result was my independent competition entry, using Swiggy as the visual reference. It placed third.',
      ),
    ],
    images: [
      shot(
        'restaurant',
        1440,
        900,
        'Restaurant menu in the UI Arena recreation with offers and dish choices',
        'Restaurant details and the menu in the competition build.',
      ),
      shot(
        'search',
        1440,
        689,
        'Search input and a row of popular cuisine shortcuts in the recreated interface',
        'The search view gives a second route into a menu.',
      ),
    ],
  }),
  project({
    slug: 'etlab-mod',
    title: 'ETLab Mod',
    discipline: 'Student interface · Android',
    year: '2026',
    summary:
      'A personal redesign of the ETLab student interface, bringing attendance, timetables and results to the front.',
    role: 'Independent student project',
    stack: ['Android'],
    repo: 'Etlab-Student-Rev-Eng',
    releases: [
      {
        tag: 'v1.1.3',
        date: '4 Dec 2026',
        assets: [
          { label: 'Download Android APK', file: 'etlab-v1.1.3-inapp-github-updater-and-grade-pills.apk' },
          { label: 'Update package (ZIP)', file: 'etlab-mod-ota-v1.1.3.zip' },
        ],
      },
    ],
    sections: [
      section(
        'What I open between classes',
        'Most days I open the student app to answer a small question. Which class is next? Which hour did I miss? I grouped those everyday tasks in an Essentials view and moved the less frequent ones into their own tabs.',
        'The attendance view breaks absences down by date and hour. For results, I paired the grade with its mark so both can be read together.',
      ),
      section(
        'One set of shortcuts, several layouts',
        'I added list and grid options plus a dark theme. The same set of shortcuts stays available as the layout changes. This is an independent interface study based on the ETLab student app.',
      ),
    ],
    images: [
      shot(
        'essentials',
        440,
        380,
        'Dark Essentials grid with attendance, assessments, results and timetable shortcuts',
        'The compact view I use for routine academic tasks.',
      ),
    ],
  }),
];

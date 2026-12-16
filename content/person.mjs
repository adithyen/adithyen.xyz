const linkedIn = 'https://www.linkedin.com/in/adithyan-h/';

export const person = {
  name: 'Adithyan H',
  handle: 'Adithyen',
  location: 'Thiruvananthapuram, Kerala, India',
  email: 'adityenh@gmail.com',
  portrait: {
    src: '/media/person/adithyan-h.webp',
    alt: 'Adithyan H standing in front of trees',
    width: 612,
    height: 612,
  },
  headline: 'Software & circuits.',
  intro:
    'I’m a computer science student in Kerala. I’ve built a ticketing desk for campus events, a bus stop alarm for my commute, and a wearable with my internship team.',
  about: [
    'I’m Adithyan, or Adithyen online. I study computer science in Thiruvananthapuram, with a specialisation in artificial intelligence and machine learning.',
    'Most of my projects start close to home. I wanted an alarm that would wake me up near my stop on the way to college. That became WakeUP-Buddy. Watching volunteers juggle sign-up forms and attendance sheets gave me the idea for VibeVenue.',
    'I also like working at the bench. During an IoT and software-defined radio internship, my teammates and I wired up a wearable prototype called VitalGuard. We could send an alert from a supervisor’s dashboard and see it arrive on the wrist display.',
    'For our college magazine, AMAS, I got to ask alumni what came after the classrooms I’m sitting in now. I collected their stories for the Alumni & Industry Insights section of the 2025–26 issue.',
  ],
  education: {
    program: 'B.Tech in Computer Science and Engineering (AI & ML)',
    institution: 'Sree Chitra Thirunal College of Engineering',
    period: 'Currently studying in Thiruvananthapuram',
    url: 'https://www.sctce.ac.in/',
  },
  profiles: [
    { name: 'GitHub', handle: 'adithyen', url: 'https://github.com/adithyen/' },
    { name: 'LinkedIn', handle: 'adithyan-h', url: linkedIn },
    { name: 'HackerRank', handle: 'adityenh', url: 'https://www.hackerrank.com/profile/adityenh' },
    { name: 'LeetCode', handle: 'adithyen', url: 'https://leetcode.com/u/adithyen/' },
    { name: 'Google Developer', handle: 'Adithyen', url: 'https://g.dev/Adithyen' },
    { name: 'Google Developer', handle: 'adithyanh', url: 'https://g.dev/adithyanh' },
    { name: 'Instagram', handle: 'adithyen', url: 'https://www.instagram.com/adithyen/' },
    { name: 'Telegram', handle: 'adithyen', url: 'https://t.me/adithyen' },
    { name: 'Discord', handle: 'adithyen' },
    { name: 'WhatsApp', handle: 'adithyen' },
  ],
  recognition: [
    {
      title: 'First place in Hack The Stack 2.0',
      organisation: 'FOSS Club, LBSITW',
      period: 'Mar 2026',
      description:
        'I worked across the club’s open-source projects, fixing input bugs and adding support for touch controls and saved tasks.',
      url: 'https://www.linkedin.com/feed/update/urn:li:share:7438828216678518784/',
      linkLabel: 'See the organisers’ results',
    },
    {
      title: 'First place in the IoT & SDR internship project competition',
      organisation: 'IEEE Communications Society Kerala Chapter',
      period: 'Summer 2026',
      description:
        'Our three-person team, IntelliSense, presented VitalGuard, a wearable prototype for outdoor workers.',
      url: '/work/vitalguard/',
      linkLabel: 'Read about VitalGuard',
    },
    {
      title: 'First place in AppSprint',
      organisation: 'μLearn, LBSITW',
      period: 'Aug 2026',
      description:
        'I built Nivara in a 15-day solo sprint. It lets residents report neighbourhood problems by voice or photo and follow each repair.',
      url: '/work/nivara/',
      linkLabel: 'Read about Nivara',
    },
    {
      title: 'Third place in UI Arena',
      organisation: 'FOSS Club, LBSITW',
      period: 'Aug 2026',
      description:
        'I recreated a food ordering flow in a 12-hour individual frontend challenge, from restaurant search through a working cart.',
      url: '/work/ui-arena/',
      linkLabel: 'View the challenge',
    },
  ],
  roles: [
    { title: 'Tech Team', organisation: 'CSI SCT SB', period: 'Since Sep 2026', status: 'Current' },
    { title: 'Tech Team', organisation: 'μLearn SCT', period: 'Since Sep 2026', status: 'Current' },
    {
      title: 'Design Team',
      organisation: 'CGPU SCTCE',
      period: 'Since Feb 2026',
      status: 'Current',
      url: 'https://www.linkedin.com/feed/update/urn:li:activity:7436013110873899008/',
      linkLabel: 'Read my announcement',
    },
    {
      title: 'Panel Member',
      organisation: 'ISTE SCT Student Chapter',
      period: 'Since Feb 2026',
      status: 'Current',
    },
    {
      title: 'Volunteer',
      organisation: 'National Service Scheme, SCTCE Unit 225',
      period: 'Since Oct 2024',
      status: 'Current',
      description:
        'I helped coordinate Niyukthi 2026, a job fair on campus, and supported job seekers on the day.',
    },
    {
      title: 'IoT & Software Defined Radio Intern',
      organisation: 'IEEE Communications Society Kerala Chapter',
      period: 'Summer 2026',
      status: 'Completed',
      description:
        'Over ten days at SCTCE, I connected sensors to cloud dashboards with MQTT and ThingSpeak, worked with Arduino, ESP32 and Raspberry Pi, and explored software-defined radio with GNU Radio.',
    },
    {
      title: 'Open-source Contributor',
      organisation: 'Hack The Stack, LBSITW',
      period: 'Feb–Mar 2026',
      status: 'Completed',
    },
    {
      title: 'Workshops on AI tools and retrieval',
      organisation: 'SCT Coding Club and IEEE Informatyka 6.0',
      period: '2026',
      status: 'Completed',
      description:
        'I built a small Model Context Protocol server with Spring AI at SCT Coding Club. At Informatyka, I followed how a retrieval system splits documents into passages and finds the ones relevant to a question.',
    },
  ],
  contributions: [
    {
      title: 'Fixed repeated zeroes in calculator input',
      organisation: 'FOSS Club, LBSITW',
      period: '13 Mar 2026',
      description:
        'Handled repeated presses of the double-zero key at the start of a number and after an operator.',
      url: 'https://github.com/FOSSCLUB-LBSITW/calculator_hts/pull/95',
      linkLabel: 'Merged pull request #95',
    },
    {
      title: 'Added touch and mouse controls',
      organisation: 'FOSS Club, LBSITW',
      period: '2 Mar 2026',
      description:
        'Added tap and click input to the club’s browser game so it could be played on a touchscreen.',
      url: 'https://github.com/FOSSCLUB-LBSITW/flappy-bird/pull/34',
      linkLabel: 'Merged pull request #34',
    },
    {
      title: 'Kept tasks across sessions',
      organisation: 'FOSS Club, LBSITW',
      period: '22 Feb 2026',
      description: 'Used local storage to save the to-do list and restore it when someone reopened the page.',
      url: 'https://github.com/FOSSCLUB-LBSITW/to-do-list/pull/23',
      linkLabel: 'Merged pull request #23',
    },
  ],
  credentials: [
    {
      title: 'Data Science for Engineers · Elite',
      organisation: 'NPTEL, IIT Madras',
      period: 'Oct 2026',
      url: 'https://beta.nptel.ac.in/verify/NOC-FXJA-9B1B-XSX16',
      linkLabel: 'Verify with NPTEL',
    },
    {
      title: '30-Day Coding Challenge',
      organisation: 'μLearn LBSITW',
      period: '2026',
      description: 'I completed a month of daily programming problems on HackerRank.',
    },
    {
      title: 'Certificate of Appreciation for Niyukthi',
      organisation: 'National Employment Service, Kerala',
      period: '2026',
      description: 'For volunteering at the Mega Job Fair at SCTCE.',
    },
  ],
};

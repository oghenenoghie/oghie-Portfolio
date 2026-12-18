export interface CurrentlyBuildingItem {
  title: string;
  text: string;
}

// What I'm actively working on right now - edit freely as priorities change.
export const currentlyBuilding: CurrentlyBuildingItem[] = [
  {
    title: 'Plutus Technologies - Cloud & Desktop Editions',
    text: 'Plutus is complete and shipping. I am now maintaining it and extending its accounting, analytics and multi-country payroll coverage across the Cloud web app and the Windows, macOS and Linux Desktop builds.',
  },
  {
    title: 'IFSNG Training Platform',
    text: 'Working through client change requests on the Institute for Fiscal Studies Nigeria training site: course calendars, guest booking and the Postgres-backed email worker on Railway.',
  },
  {
    title: 'Intelligent CBT Platform',
    text: 'Building AI-assisted school exams on FastAPI and Next.js, with questions drafted by Claude only from school-approved materials and a web and offline desktop client planned.',
  },
  {
    title: 'AI-Assisted Software Development',
    text: 'Building production systems with AI pair-programming while keeping architecture, testing and security discipline in place.',
  },
  {
    title: 'This Portfolio',
    text: 'Continuously evolving this site as a software-engineering showcase, including reusable project case-study tooling.',
  },
];

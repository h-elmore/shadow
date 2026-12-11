// Edit the weekly agenda here. Copy an entry to add another week.
const labAgenda = [
  {
    dates: "December 7–13, 2026",
    title: "Getting started with electrophysiology",
    status: "Orientation",
    tasks: [
      "Make electrically isolating wells.",
      "Insert steel pin electrodes.",
      "Learn what the electrical recording equipment does.",
      "Read the fundamentals of action potentials and electrophysiological recordings.",
      "Plan journal club and the recording schedule for next semester."
    ],
    readings: [
      { title: "Chapter 9 · Membrane Potential and Passive Electrical Properties", url: "readings/pns_ch9_reading.pdf" },
      { title: "Chapter 10 · The Action Potential", url: "readings/pns_ch10_reading.pdf" }
    ],
    videos: [
      { title: "Supplemental video 1", url: "https://youtu.be/-uty1gne6zs?si=fc0y9HKLeg7-7tHu" },
      { title: "Supplemental video 2", url: "https://youtu.be/X2IBHHMpPTI?si=Nq9iSRtg_g0JAQmk" }
    ]
  },
  {
    dates: "December 14–20, 2026",
    title: "Understanding the basics of neuronal excitability",
    status: "Reading Week",
    tasks: [], 
    readings: [
      { title: "Chapter 9 · Membrane Potential and Passive Electrical Properties", url: "readings/pns_ch9_reading.pdf" },
      { title: "Chapter 10 · The Action Potential", url: "readings/pns_ch10_reading.pdf" }
    ],
    videos: [] 
  },
  {
    dates: "December 21–27, 2026",
    title: "Break",
    status: "Break",
    tasks: [], readings: [], videos: []
  },
  {
    dates: "January 2027 · Date TBD",
    title: "Getting acquainted with electrophysiological recordings",
    status: "Orientation + Training",
    tasks: [
      "Continue practice making electrically isolating wells.",
      "Insert steel pin electrodes.",
      "Learn what the electrical recording equipment does.",
      "Meet with Alice/Gwen for a lab chore orientation.",
    ], 
    readings: [], videos: [],
    podcasts: [
      { title: "Eve Marder on the Crucial Resilience of Neurons", url: "https://www.quantamagazine.org/eve-marder-on-the-crucial-resilience-of-neurons-20210517/" }
    ]
  }
];

const labLinks = {
  notion: "https://snapdragon-myrtle-b19.notion.site/430a199439d38075ade8c9050bdc35ae?v=430a199439d380c892c1000ce49bf48a&pvs=18",
  primer: "https://action-potential-lab-primer.halla-elmore.chatgpt.site"
};

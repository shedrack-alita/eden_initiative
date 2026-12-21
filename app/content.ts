export const name = "EDEN Initiative for Sustainable Development";
export const vision =
  "An Africa where sustainable energy access, environmental integrity, and climate resilience underpin a just and prosperous future.";
export const mission =
  "To advance sustainable energy, climate action, and environmental stewardship in Africa through rigorous research, public education, and evidence-based policy advocacy, translating knowledge into practical community solutions that support a just transition towards Net Zero.";
export const methods = [
  {
    id: "research",
    title: "Research",
    icon: "research",
    line: "Independent evidence for better energy and climate decisions.",
    photo: "team",
    detail:
      "We investigate the cost, reliability and environmental impact of energy choices. Our approach starts with a clear question, makes methods and limitations visible and welcomes independent review.",
    question:
      "How much does reliable electricity really cost a household once backup power is included?",
    action: "Explore research questions",
    to: "/knowledge/?type=Research",
  },
  {
    id: "education",
    title: "Education",
    icon: "education",
    line: "Making energy and climate knowledge accessible to all.",
    photo: "people",
    detail:
      "We translate research into practical lessons for students, educators and communities. Workshops, teaching materials and public discussions can help people use evidence in their own decisions.",
    question:
      "Can a household compare two energy offers using its own bills and hours of supply?",
    action: "Read our learning guides",
    to: "/knowledge/?type=Education",
  },
  {
    id: "policy",
    title: "Policy advocacy",
    icon: "policy",
    line: "Bringing evidence into public policy and debate.",
    photo: "city",
    detail:
      "We bring independent analysis and community experience to public consultations. Our policy work examines who pays for a change, who benefits and what evidence would show that implementation has begun.",
    question:
      "When a new energy programme is announced, how can residents track what gets delivered?",
    action: "Explore policy questions",
    to: "/knowledge/?type=Policy",
  },
  {
    id: "community",
    title: "Community action",
    icon: "environment",
    line: "Testing practical solutions with local communities.",
    photo: "forest",
    detail:
      "A local need or an unanswered research question guides each proposed pilot. Residents help define the goals, choose indicators and plan for maintenance. What we learn informs future research and policy recommendations.",
    question:
      "How will a community know whether a new energy service still meets its needs a year later?",
    action: "See project concepts",
    to: "/projects/",
  },
];
export const themes = [
  {
    title: "Sustainable energy and energy transition",
    short: "Clean energy",
    sdg: "7",
    text: "How can households, schools and businesses afford reliable power? We compare renewables, storage, nuclear energy, efficiency and grid infrastructure in light of local needs, costs, safety and lifecycle emissions.",
  },
  {
    title: "Climate action, decarbonisation and resilience",
    short: "Climate action",
    sdg: "13",
    text: "What would it take to cut emissions while protecting energy services from flooding and heat? We examine the assumptions behind Net Zero plans and how progress could be measured.",
  },
  {
    title: "Just transition and climate equity",
    short: "Just transition",
    sdg: "7 & 13",
    text: "Who pays for changes in energy supply and who benefits? We look at livelihoods, skills, affordability, energy finance and the participation of underserved communities in public decisions.",
  },
  {
    title: "Environmental integrity and stewardship",
    short: "Environment",
    sdg: "7 & 13",
    text: "What happens to land, water and equipment over the life of an energy project? We examine pollution, ecosystem protection, responsible reuse and the disposal of energy technologies.",
  },
];
export const values = [
  [
    "Sustainability",
    "Consider the long-term effects of energy choices on people and ecosystems.",
  ],
  [
    "Innovation",
    "Test new ideas against local needs before recommending wider use.",
  ],
  [
    "Integrity",
    "Disclose uncertainties, funding and conflicts of interest, and correct mistakes.",
  ],
  [
    "Collaboration",
    "Work with communities, researchers and institutions while preserving independent judgement.",
  ],
  [
    "Educational Empowerment",
    "Help people understand evidence and take part in decisions.",
  ],
  [
    "Global Citizenship",
    "Bring African perspectives to shared energy and climate challenges.",
  ],
  [
    "Resilience",
    "Help communities and institutions anticipate disruption and adapt to change.",
  ],
];
export const readers = [
  {
    id: "energy-access",
    type: "Research",
    topic: 0,
    photo: "city",
    title: "What counts as reliable electricity access?",
    lead: "A grid connection is one part of the picture. A useful assessment also asks when power is available, what it costs and what people can do with it.",
    points: [
      [
        "Start with the service",
        "Ask a shopkeeper which hours matter most for refrigeration or lighting. A daily average can hide an interruption at the busiest time of day.",
      ],
      [
        "Count the full cost",
        "Compare electricity bills, fuel, charging fees and repairs over the same period. Record one-off equipment costs separately so readers can see the difference between getting started and keeping the service running.",
      ],
      [
        "Check what the evidence can support",
        "Compare experiences across seasons and income groups. A short diary can reveal questions worth investigating, but a few households cannot represent an entire state.",
      ],
    ],
  },
  {
    id: "just-transition",
    type: "Policy",
    topic: 2,
    photo: "people",
    title: "Who benefits from a just energy transition?",
    lead: "A policy can cut emissions and still put pressure on the families least able to pay. These questions help make the distribution of costs and benefits visible.",
    points: [
      [
        "Who has a voice?",
        "Identify the people likely to be affected, including informal workers, tenants and small businesses. Ask how their priorities could change the design of the policy.",
      ],
      [
        "Who can afford the change?",
        "Look at the deposit as well as monthly payments. An offer that costs less over five years can still be out of reach on day one.",
      ],
      [
        "How will people challenge a decision?",
        "Check whether a named institution receives complaints, explains eligibility and reports publicly on the action it takes.",
      ],
    ],
  },
  {
    id: "net-zero",
    type: "Education",
    topic: 1,
    photo: "forest",
    title: "How to read a Net Zero commitment",
    lead: "A target year is only the starting point. Use this guide to examine the evidence behind a climate pledge.",
    points: [
      [
        "Find the baseline",
        "Which year, emissions sources and sectors does the commitment cover? Look for the starting emissions figure and its unit of measurement.",
      ],
      [
        "Look for near-term reductions",
        "Identify what should change in the next few years, who is responsible and how the work will be financed. Separate proposed actions from funded ones.",
      ],
      [
        "Check what remains",
        "Ask which emissions are expected to remain after reductions and how removals would be measured. Watch for changes in scope when comparing reports.",
      ],
    ],
  },
  {
    id: "solar-waste",
    type: "Research",
    topic: 3,
    photo: "solar",
    title: "Where do solar components go after use?",
    lead: "A study of solar access can follow equipment from purchase through repair, replacement and collection.",
    points: [
      [
        "Map the chain",
        "Ask users, repairers and suppliers who takes responsibility when equipment stops working. Identify gaps between written warranties and actual collection arrangements.",
      ],
      [
        "Track outcomes",
        "Record repair, reuse, replacement and documented recycling separately. Mark an unknown destination as unknown.",
      ],
      [
        "Compare burdens",
        "Examine transport and replacement costs across communities. Ask who pays for collection and whether distance affects participation.",
      ],
    ],
  },
  {
    id: "pledge-to-delivery",
    type: "Policy",
    topic: 1,
    photo: "team",
    title: "From policy announcement to delivery",
    lead: "A simple evidence checklist helps distinguish an announcement from a decision, a funded programme and a working service.",
    points: [
      [
        "Locate the decision",
        "Record the issuing authority, date, affected groups and source document. Check whether the text proposes a change or brings it into effect.",
      ],
      [
        "Trace implementation",
        "Look for the responsible institution, a budget, a timetable and documented activity. Keep each dated source alongside the claim it supports.",
      ],
      [
        "Ask about outcomes",
        "A contract indicates that procurement has progressed. To assess the service itself, ask users about availability, affordability and reliability.",
      ],
    ],
  },
  {
    id: "energy-diary",
    type: "Education",
    topic: 0,
    photo: "people",
    title: "A seven-day household energy diary",
    lead: "Use a notebook to explore when electricity matters most in your home. Keep personal account numbers and precise addresses out of the record.",
    points: [
      [
        "Choose a routine",
        "Start with one activity, such as studying after dark. Write down the hours when you need electricity for that activity.",
      ],
      [
        "Record each day",
        "Note when supply was available, any alternative you used and what you spent. Keep estimates separate from amounts on receipts.",
      ],
      [
        "Reflect together",
        "At the end of the week, identify the interruptions that mattered most and why. Consider repeating the exercise at another time of year.",
      ],
    ],
  },
];
export const projects = [
  {
    title: "Community energy diaries",
    topic: 0,
    photo: "city",
    summary:
      "Would a shared diary of outages and energy spending reveal barriers that a connection count misses?",
    steps: [
      "Agree on questions with residents and obtain consent.",
      "Test a short diary and compare the cost of different backup options.",
      "Review anonymised patterns with residents before proposing action.",
    ],
    metric:
      "Hours of supply during priority activities and weekly spending on backup power.",
  },
  {
    title: "Climate literacy workshops",
    topic: 1,
    photo: "team",
    summary:
      "Could a short workshop help students evaluate the evidence behind a climate commitment?",
    steps: [
      "Select a public pledge with educators.",
      "Practise identifying baselines, milestones and responsible institutions.",
      "Invite learners to assess a second pledge independently.",
    ],
    metric:
      "Change in the number of claims learners can verify using a source.",
  },
  {
    title: "A voice in energy planning",
    topic: 2,
    photo: "people",
    summary:
      "How can small businesses and underserved households shape a local energy proposal?",
    steps: [
      "Identify whose views are missing.",
      "Facilitate an accessible community discussion.",
      "Trace recommendations into a revised proposal.",
    ],
    metric:
      "Resident recommendations addressed, with reasons recorded for each decision.",
  },
  {
    title: "Solar equipment after use",
    topic: 3,
    photo: "solar",
    summary:
      "What prevents households from returning worn-out solar products for responsible recovery?",
    steps: [
      "Map available collection options.",
      "Interview suppliers and users about practical barriers.",
      "Share the findings and identify gaps in collection coverage.",
    ],
    metric: "Travel time and cost to reach a documented collection point.",
  },
];
export const pages: Record<string, [string, string, string]> = {
  about: [
    "About EDEN",
    "Our story",
    "Our work began in Nigeria with a question about how Africa can expand access to energy while protecting the climate.",
  ],
  work: [
    "Our work",
    "How we work",
    "Research, education and policy advocacy guide our work. Community projects help us test ideas and learn directly from people who use energy every day.",
  ],
  focus: [
    "Focus areas",
    "Our research priorities",
    "We study how energy decisions affect people, the climate and the natural environment, starting in Nigeria and looking across Africa.",
  ],
  knowledge: [
    "Knowledge Hub",
    "Knowledge Hub",
    "Explore research questions, learning guides and policy analysis on energy and climate in Africa.",
  ],
  projects: [
    "Projects",
    "Community projects",
    "These are illustrative project concepts for discussion. No funding, fieldwork or results are implied.",
  ],
  news: [
    "News & events",
    "News and events",
    "Institutional milestones, announcements and opportunities to join EDEN’s work.",
  ],
  involved: [
    "Get involved",
    "Work with EDEN",
    "Contribute your time, collaborate on research or help fund independent work on energy and climate.",
  ],
  volunteer: [
    "Volunteer",
    "Volunteer with EDEN",
    "Tell us what you would like to contribute and when you are available.",
  ],
  partner: [
    "Partner with us",
    "Partner with EDEN",
    "We welcome conversations with universities, community groups, public institutions, funders and businesses.",
  ],
  donate: [
    "Donate",
    "Support our work",
    "Explore a one-off or monthly contribution towards research, public education, policy advocacy and community action.",
  ],
  contact: [
    "Contact",
    "Contact EDEN",
    "EDEN Initiative for Sustainable Development is based in Ibadan, Oyo State, Nigeria.",
  ],
  newsletter: [
    "Newsletter",
    "EDEN updates",
    "Choose the research, policy and programme updates you would like to receive.",
  ],
  privacy: [
    "Privacy",
    "Privacy in this preview",
    "This preview does not send your form entries to EDEN or collect payments.",
  ],
};

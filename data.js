/*  ALL THE WORDS ON THE SITE LIVE IN THIS FILE.
    Change text between the "quotes". Keep the quotes and the commas.
    This file is public: anything typed here can be read by anyone.

    Times use the 24-hour clock: "09:30" is 9:30 AM, "14:00" is 2:00 PM.
    See README.md for step-by-step instructions.
*/
window.CONVENTION = {
  name: "BYU Braver Angels Peacemaking Convention",

  // Logos at the top of the page. Put the picture in an "images" folder, then add a line like
  //   { file: "images/logo.png", alt: "Convention logo" },
  logos: [
    { file: "images/braver-angels-logo.svg", alt: "Braver Angels" }
  ],

  // Shown above each day's schedule. Leave "" to hide.
  timeNote: "Sessions end 10 minutes early so you have time to get to the next one.",

  contact: {
    phone: "435-899-1171",
    email: "kaybagel@byu.edu"
  },

  // Paste each survey link between the quotes. Empty means "Coming soon".
  surveys: {
    pre: "",
    post: ""
  },

  days: [
    { id: "friday",   label: "Friday",   date: "2027-02-19", ends: "21:00", showDayEnd: true },
    { id: "saturday", label: "Saturday", date: "2027-02-20", ends: "18:00" }
  ],

  tracks: [
    { id: "t1", label: "Track 1", name: "BYU Connections with Peacemaking" },
    { id: "t2", label: "Track 2", name: "BA offerings" },
    { id: "t3", label: "Track 3", name: "Red / Blue Workshop", limited: true },
    { id: "t4", label: "Track 4", name: "CCI Immigration Series", limited: true,
      note: "Plan to stay with this track the whole time." },
    { id: "t5", label: "Track 5", name: "Debates" }
  ],

  // Shown with the track buttons.
  trackTip: "You can choose sessions from different tracks. The exception is Track 4: plan to stay with it the whole time.",

  /*  SESSIONS
      id          used in the web address and the handouts folder. Don't change it once shared.
      start, end  end is optional. approx: true puts a ~ before the end time.
      dropIn      true = open for a long stretch, listed at the top of the day.
      presenters  a name in quotes. { name: "", confirmed: false } shows as "TBA".
                  When someone says yes, type their name and change false to true.
      about       description. Leave "" to show "Details coming soon".
      note        short extra line.
      handouts    see README.md.
  */
  sessions: [

    // ───────────── FRIDAY ─────────────
    {
      id: "fri-check-in", day: "friday", start: "15:00", dropIn: true,
      title: "Check-in / help desk",
      room: "Carpet area 2297 B",
      presenters: [],
      about: "",
      note: "Drop in any time.",
      handouts: []
    },
    {
      id: "fri-games-music", day: "friday", start: "15:00", dropIn: true,
      title: "Games & music hangout, cornhole, mingling",
      room: "TBA",
      presenters: [],
      about: "",
      note: "Continues in the evening.",
      handouts: []
    },
    {
      id: "fri-exhibit-hall", day: "friday", start: "15:00", dropIn: true,
      title: "Exhibit hall and art contest",
      room: "Atrium",
      presenters: [],
      about: "",
      note: "Open during dinner, closed during the plenary.",
      closed: { from: "18:30", to: "20:00" },
      handouts: []
    },
    {
      id: "fri-dinner", day: "friday", start: "17:00",
      title: "Dinner",
      room: "Ballroom",
      presenters: [],
      about: "",
      handouts: []
    },
    {
      id: "fri-opening-plenary", day: "friday", start: "18:30", end: "19:50", approx: true,
      title: "Opening Plenary",
      room: "Auditorium 2254",
      presenters: [ { role: "Keynote", name: "", confirmed: false } ],
      about: "Welcome and invocation, introductions and theme, keynote, music, announcements.",
      handouts: []
    },
    {
      id: "fri-film-a-house-united", day: "friday", start: "20:00", end: "21:00", approx: true,
      tag: "Track 1",
      title: "Film screening of “A House United” and Q&A",
      room: "Auditorium 2254",
      presenters: [
        { name: "", confirmed: false },
        { name: "", confirmed: false },
        { name: "", confirmed: false }
      ],
      about: "",
      note: "Made in partnership with BYU Broadcasting.",
      handouts: []
    },
    {
      id: "fri-disagree-better", day: "friday", start: "20:00",
      title: "Skills for Disagree Better workshop",
      room: "TBA",
      presenters: [ "Grant L.", "Craig L." ],
      about: "",
      handouts: []
    },
    {
      id: "fri-immigration-debate", day: "friday", start: "20:00", end: "21:00", approx: true,
      title: "Debate on immigration",
      room: "Ballroom",
      presenters: [ { role: "Chair", name: "Dan Jones" } ],
      about: "",
      note: "Open to all. Highly recommended for Saturday’s immigration track. Resolution TBA.",
      handouts: []
    },

    // ───────────── SATURDAY: EVERYONE ─────────────
    {
      id: "sat-exhibit-hall", day: "saturday", start: "08:00", dropIn: true, allDay: true,
      title: "Exhibit hall and art contest",
      room: "Atrium",
      presenters: [],
      about: "",
      handouts: []
    },
    {
      id: "sat-check-in", day: "saturday", start: "08:00",
      title: "Check-in and light breakfast",
      room: "Check-in: 2297 B. Breakfast: TBA",
      presenters: [],
      about: "",
      handouts: []
    },
    {
      id: "sat-welcome", day: "saturday", start: "09:00",
      title: "Welcome by students",
      room: "Auditorium 2254",
      presenters: [],
      about: "",
      handouts: []
    },
    {
      id: "sat-lunch", day: "saturday", start: "13:00",
      title: "Lunch",
      room: "TBA",
      presenters: [],
      about: "",
      note: "With “Question of Curiosity” table cards.",
      handouts: []
    },
    {
      id: "sat-closing-plenary", day: "saturday", start: "17:00", end: "18:00", approx: true,
      title: "Closing Plenary",
      room: "Auditorium 2254",
      presenters: [ { name: "", confirmed: false } ],
      about: "",
      handouts: []
    },

    // ───────────── SATURDAY: TRACK 1 ─────────────
    {
      id: "t1-families-politics", day: "saturday", track: "t1", start: "09:30",
      title: "Families & Politics workshop",
      room: "Room 2269",
      presenters: [
        { name: "", confirmed: false },
        { name: "", confirmed: false }
      ],
      about: "",
      handouts: []
    },
    {
      id: "t1-late-morning", day: "saturday", track: "t1", start: "11:30",
      title: "Topic TBA",
      room: "Room 2269",
      presenters: [ "TBA" ],
      about: "",
      handouts: []
    },
    {
      id: "t1-social-media", day: "saturday", track: "t1", start: "14:00",
      title: "Social Media, Algorithms & Polarization",
      room: "Room 2269",
      presenters: [ "Julie Rose", "Laryssa Bishop", "Megan Murff" ],
      about: "Explore how algorithms, outrage, selective information, and online behavior shape our perceptions of one another.",
      handouts: []
    },
    {
      id: "t1-campus-conversations", day: "saturday", track: "t1", start: "15:30",
      title: "Campus Conversations",
      room: "Room 2269",
      presenters: [ "Ellie Jacob and team" ],
      about: "",
      note: "Topic TBA.",
      handouts: []
    },

    // ───────────── SATURDAY: TRACK 2 ─────────────
    {
      id: "t2-depolarizing-conversations", day: "saturday", track: "t2", start: "09:30",
      title: "Braver Ed: Depolarizing Conversations",
      room: "TBA",
      presenters: [ "Debbie Valasquez", "Grant Lichtman" ],
      about: "",
      handouts: []
    },
    {
      id: "t2-depolarizing-ourselves", day: "saturday", track: "t2", start: "11:30",
      title: "Depolarizing Ourselves workshop",
      room: "TBA",
      presenters: [ "Christian Lippert", "Carrie Akston" ],
      about: "",
      handouts: []
    },
    {
      id: "t2-humble-conversations", day: "saturday", track: "t2", start: "14:00",
      title: "Braver Ed: Humble Conversations",
      room: "TBA",
      presenters: [ "Debbie Valasquez", "Craig Lincoln" ],
      about: "",
      handouts: []
    },
    {
      id: "t2-interfaith-speaker", day: "saturday", track: "t2", start: "15:30",
      title: "Peacemaking and/or Interfaith Speaker",
      room: "TBA",
      presenters: [ "Maury Giles (BA CEO)" ],
      about: "",
      note: "Title TBA.",
      handouts: []
    },

    // ───────────── SATURDAY: TRACK 3 ─────────────
    {
      id: "t3-red-blue-1", day: "saturday", track: "t3", start: "09:30", end: "12:50",
      title: "Red / Blue workshop, part 1",
      room: "Rooms 2265 and 2267",
      presenters: [ "Erika Munson", "Emily Taylor" ],
      about: "",
      handouts: []
    },
    {
      id: "t3-red-blue-2", day: "saturday", track: "t3", start: "14:00", end: "15:20",
      title: "Red / Blue workshop, part 2",
      room: "Rooms 2265 and 2267",
      presenters: [ "Erika Munson", "Emily Taylor" ],
      about: "",
      handouts: []
    },
    {
      id: "t3-depolarizing-games", day: "saturday", track: "t3", start: "15:30",
      title: "Depolarizing games",
      room: "Rooms 2265 and 2267",
      presenters: [ "Carrie Akston", "Megan Murff" ],
      about: "",
      handouts: []
    },

    // ───────────── SATURDAY: TRACK 4 ─────────────
    {
      id: "t4-common-ground-1", day: "saturday", track: "t4", start: "09:30", end: "12:50",
      title: "Common Ground workshop, part 1",
      room: "Room 2258",
      presenters: [ "David Lapp", "Chelsea Johnson" ],
      about: "",
      note: "Friday’s debate is highly encouraged.",
      handouts: []
    },
    {
      id: "t4-common-ground-2", day: "saturday", track: "t4", start: "14:00", end: "15:20", approx: true,
      title: "Common Ground workshop, part 2",
      room: "Room 2258",
      presenters: [ "David Lapp", "Chelsea Johnson" ],
      about: "",
      handouts: []
    },
    {
      id: "t4-constituent-activity", day: "saturday", track: "t4", start: "15:30", end: "16:50",
      title: "Constituent Activity",
      room: "Room 2258",
      presenters: [
        { role: "With", name: "", confirmed: false },
        "David Lapp",
        "Chelsea Johnson"
      ],
      about: "",
      handouts: []
    },

    // ───────────── SATURDAY: TRACK 5 ─────────────
    {
      id: "t5-morning-debate", day: "saturday", track: "t5", start: "09:30", end: "10:50", approx: true,
      title: "Debate",
      room: "Ballroom",
      presenters: [ { role: "Chair", name: "Dan Jones" } ],
      about: "",
      note: "Topic and resolution TBA.",
      handouts: []
    },
    {
      id: "t5-free-time", day: "saturday", track: "t5", start: "11:00", end: "11:20",
      title: "Free time: exhibit hall or art contest",
      room: "Atrium",
      presenters: [],
      about: "",
      handouts: []
    },
    {
      id: "t5-republicans-democrats-debate", day: "saturday", track: "t5", start: "11:30", end: "12:50",
      title: "Debate with BYU College Republicans and College Democrats, BYU Peacemaker Project",
      room: "Ballroom",
      presenters: [ { role: "Chair", name: "TBA" } ],
      about: "",
      note: "Topic TBA.",
      handouts: []
    },
    {
      id: "t5-provo-panel", day: "saturday", track: "t5", start: "14:00", end: "15:20",
      title: "Provo Panel",
      room: "Ballroom",
      presenters: [
        { name: "Marsha Judkins",
          title: "Provo Mayor",
          about: "Bachelor’s degree and MPA from BYU",
          link: "https://www.provo.gov/1292/About-Mayor-Judkins" },
        { name: "David Chappell",
          title: "Utah State Representative, District 62",
          about: "Bachelor’s degree from BYU",
          link: "https://en.wikipedia.org/wiki/David_Chappell_(politician)" },
        { name: "Keith Grover",
          title: "Utah State Senator, District 23",
          about: "Bachelor’s degree from BYU",
          link: "https://senate.utah.gov/sen/GROVEK/" },
        { name: "Corey Astill",
          title: "Utah County Clerk",
          about: "Bachelor’s degree from BYU",
          link: "https://www.linkedin.com/in/coreyastill/" },
        { name: "Katrice MacKay",
          title: "Provo City Council, Citywide District I",
          about: "Bachelor’s degree from BYU",
          link: "https://www.provo.gov/m/directory/employee?eid=155" },
        { name: "Gary Garrett",
          title: "Provo City Council, Citywide District II",
          about: "Bachelor’s degree from BYU",
          link: "https://www.provo.gov/m/directory/employee?eid=156" },
        "a Utah County Commissioner",
        { role: "Moderator", name: "Matt Waldrip",
          title: "Co-Founder and Managing Partner, Alpine Peak Partners",
          about: "Bachelor’s degree from BYU; visiting professor of POLI 349R",
          link: "https://www.linkedin.com/in/matt-waldrip-53643113" }
      ],
      about: "",
      handouts: []
    },
    {
      id: "t5-immigration-debate", day: "saturday", track: "t5", start: "15:30", end: "16:50",
      title: "Debate on immigration",
      room: "Ballroom",
      presenters: [ { role: "Chair", name: "Sam Rechek" } ],
      about: "",
      note: "Resolution TBA.",
      handouts: []
    }
  ]
};

export type BookTheme = "crimson" | "cream" | "obsidian";

export type BookEmblem =
  | "lamp"
  | "notebook"
  | "key"
  | "ferry"
  | "bell"
  | "staircase"
  | "compass"
  | "letter"
  | "clock";

export interface Essay {
  issue: string;
  slug: string;
  title: string;
  subtitle: string;
  topic: "Attention" | "Craft" | "Ideas";
  minutes: number;
  summary: string;
  body: string[];
  theme: BookTheme;
  tilt: number;
  emblem: BookEmblem;
  author?: string;
  label?: string;
  coverImage?: string;
  backCoverImage?: string;
  endorsements?: { quote: string; author: string; role: string }[];
}

export const ESSAYS: Essay[] = [
  {
    issue: "01",
    slug: "khothengai-book",
    title: "Khothengai",
    subtitle: "Philosophy and Theology",
    author: "Jangminlal Mate",
    label: "Book",
    topic: "Ideas",
    minutes: 8,
    coverImage: "/covers/khothengai-front.jpg",
    backCoverImage: "/covers/khothengai-back.jpg",
    summary:
      "Jangminlal Mate's first book exploring Philosophy, Theology, Ethics, and the dialogue between Science and Religion in Thadou-Kuki.",
    body: [
      "Jangminlal Mate hin Master of Arts (Philosophy) chule Master of Philosophy (Philosophy), Pune mun a ana jou in chule Bachelor of Divinity, Allahabad mun a ana jou in ahi. KWS, Pune mun a kum thum chaplain in ana pang in, Discipleship Theological Seminary, K. Salbung a kum-nga sung Theology, Philosophy, Ethics le Apologetics anahil in ahi. India ading a hetthei tah Prof. Job Kozhamthadam (Philosopher of Science) noija Science le Religion Dialogue to kisai in kichuhna ana nei in, mun chom-chom ajong hiche to kitoh a workshop kibol ho’a hatah in ana pang jing in ahi. Hiche lekhabu Khothengai hi a lekha sut masahpen ahi.",
    ],
    endorsements: [
      {
        quote:
          "Mihem khat in kho a hetthei a kipat dohna le lungthim kicholdo sah theilou, Hinkho ipi ham? ti thudoh alhangpi hettheina lekhabu KHOTHENGAI kiti Thadou-Kuki pao a amasapen loi khat ahin kithang-at aum lheh jeng’e. Hitobang’a kholgilna neitah a leiset semtil a kipat hetgilna nei masaho a kon hetna tampi hungkila khom a eiho hetna le tahsan thua hetbai lamtah a hung kisundoh lekhabu hin kho hethei adehset a khangthah ho a dinga sana le dangka sang’a manlu jo ahi. Chule houlamkai ho, lhagao le tahsa thudol a hetna kholgil nom hon nitin hinkho a hindan ho hetthemna ding a manchah jing thei lekhabu ahi. Koi hile Hinkho ipi ham? Leiset le asung’a thilhohi ipi jeh a kisem ham? ti ho dohna na lunggil’a nangaitou jing’a ahile hiche lekhabu na sim a kon hetgilna le donbutna na mutei ding ahi.",
        author: "Gl. David J. Haokip",
        role: "Ph.D Scholar, National Institute of Advanced Studies, Bangalore",
      },
      {
        quote:
          "Hiche lekhabu KHOTHENGAI kiti hi hetna le tahsan chekhom dan kiseina phatah ahi in, tulai phat toh kitoh ading a kisun lekha manlu tah chu ahi. Adeh a Thadou-Kuki paova hitobang ahung kisut doh hi pha kasa lheh in, asim jousen tahsan hatbe naleh hatbe na’a anei ding jong katah san in ahi.",
        author: "Thangboi Gangte",
        role: "MCS, ADC Churachandpur",
      },
    ],
    theme: "obsidian",
    tilt: -1.8,
    emblem: "compass",
  },
  {
    issue: "02",
    slug: "slow-reading",
    title: "The Case for Slow Reading",
    subtitle: "On giving one page more time than it asks for",
    topic: "Attention",
    minutes: 6,
    summary: "What changes when you give one page more time than it asks for.",
    body: [
      "Most of what we read is built to be finished. A good page is built to be returned to.",
      "Try reading one paragraph twice before moving on. The first pass tells you what it says. The second tells you whether you believe it.",
      "Slowness is not the goal. It is the room in which disagreement, memory and new questions have time to show up.",
    ],
    theme: "obsidian",
    tilt: -2.2,
    emblem: "lamp",
  },
  {
    issue: "03",
    slug: "quiet-platform",
    title: "The Quiet Platform",
    subtitle: "Notes from an unhurried margin",
    topic: "Attention",
    minutes: 5,
    summary: "Why silence at the edges of a day sharpens what survives inside it.",
    body: [
      "Before a thought becomes useful, it usually spends a long season looking ordinary.",
      "Give your attention a place without notifications—a bench, a margin, a quiet twenty minutes before the house wakes.",
      "What returns to you there is rarely urgent, and almost always what mattered.",
    ],
    theme: "cream",
    tilt: -1.8,
    emblem: "ferry",
  },
  {
    issue: "04",
    slug: "thinking-badly",
    title: "Notebooks Are for Thinking Badly",
    subtitle: "A rough page is where clarity starts",
    topic: "Craft",
    minutes: 4,
    summary: "A rough page is where a clear idea usually starts.",
    body: [
      "A notebook that only holds finished sentences is a display case.",
      "Write the clumsy version. Cross it out. The crossing out is part of the thought, and it shows you what you meant instead.",
      "Keep the pages nobody will see. They are where you can afford to be wrong.",
    ],
    theme: "crimson",
    tilt: 2.2,
    emblem: "notebook",
  },
  {
    issue: "05",
    slug: "open-question",
    title: "Leaving a Question Open",
    subtitle: "Not every answer is due by Friday",
    topic: "Ideas",
    minutes: 5,
    summary: "Not every good question needs an answer by Friday.",
    body: [
      "An early answer closes a door that a question was holding open.",
      "Carry the question for a while. Notice what it attaches itself to: a conversation, a walk, a line in an unrelated book.",
      "When an answer does arrive, it will have been tested against more of your life.",
    ],
    theme: "obsidian",
    tilt: -2.0,
    emblem: "key",
  },
  {
    issue: "06",
    slug: "nine-bells",
    title: "Nine Bells for Memory",
    subtitle: "What lingers after a book closes",
    topic: "Ideas",
    minutes: 7,
    summary: "The sentences that stay with us are rarely the ones we highlighted.",
    body: [
      "We underline what sounds clever in the moment, then forget why it mattered a week later.",
      "True reading happens in the days afterward, when an image from chapter four resurfaces mid-walk.",
      "Trust what comes back unprompted; memory is a stricter editor than any pen.",
    ],
    theme: "cream",
    tilt: 1.8,
    emblem: "bell",
  },
  {
    issue: "07",
    slug: "glass-staircase",
    title: "The Second Draft",
    subtitle: "On stripping away what sounded smart",
    topic: "Craft",
    minutes: 6,
    summary: "Revision is not polishing the ornament; it is finding the beam underneath.",
    body: [
      "The first draft proves to you that the idea exists. The second draft removes everything you wrote to convince yourself.",
      "Look closely at your favorite paragraph—often it is doing the least work.",
      "Cut until what remains feels inevitable, even if it looks simpler than when you began.",
    ],
    theme: "crimson",
    tilt: -2.1,
    emblem: "staircase",
  },
  {
    issue: "08",
    slug: "unhurried-compass",
    title: "The Unhurried Compass",
    subtitle: "Working without an artificial clock",
    topic: "Attention",
    minutes: 5,
    summary: "Depth requires longer horizons than a single afternoon sprint.",
    body: [
      "Speed is easy to measure, so we mistake it for seriousness.",
      "Set a compass by what you still want to be building five years from now, not what clears a checklist tonight.",
      "Patience compounds quietly until suddenly nothing else looks like it.",
    ],
    theme: "obsidian",
    tilt: 2.0,
    emblem: "compass",
  },
  {
    issue: "09",
    slug: "folded-letter",
    title: "Letters Never Sent",
    subtitle: "Writing for one imagined reader",
    topic: "Craft",
    minutes: 4,
    summary: "Addressing a single real person cures almost every stiffness in prose.",
    body: [
      "When you write for everyone, your voice flattens into a broadcast.",
      "Picture one thoughtful friend across a table and tell them the honest version of what you noticed.",
      "Clarity is mostly affection for the person on the other side of the page.",
    ],
    theme: "cream",
    tilt: -1.9,
    emblem: "letter",
  },
  {
    issue: "10",
    slug: "last-hour",
    title: "In Praise of Margin",
    subtitle: "Leaving room between thoughts",
    topic: "Ideas",
    minutes: 6,
    summary: "A crowded schedule leaves no air for unexpected connections.",
    body: [
      "Every page needs white space around the ink so the eye knows where to rest.",
      "A week works the same way: pack every hour and nothing new can cross your path.",
      "Protect an empty afternoon as fiercely as your finest work.",
    ],
    theme: "crimson",
    tilt: 2.1,
    emblem: "clock",
  },
];

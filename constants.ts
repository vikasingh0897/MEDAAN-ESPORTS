import { Tournament, TournamentStatus, Team, Service, Partner } from './types';

export const COMPANY_DETAILS = {
  name: "Medaan Esports",
  tagline: "The Ultimate Esports Platform",
  description: "Medaan Esports is a competitive gaming platform that organizes professional, fair, and opportunity-driven esports tournaments to help emerging players grow and showcase their skills.",
  mission: "To create India’s most trusted competitive esports platform by empowering grassroots talent and building a globally recognized esports ecosystem.",
  vision: "Organize high-quality esports tournaments, promote fair play, provide platforms for team building, and help gamers monetize their skills.",
  founded: "November 14, 2024",
  location: "Jaipur, India",
  email: "medaanoffreefire@gmail.com",
  phone: ["+91 85610 67438", "+91 63503 86431"],
  address: "Online-based operations",
  story: "Arvind was working in PMS (Portfolio Management Services) when he noticed that most young people around him were spending a large part of their time on mobile gaming. Instead of seeing it as wasted time, he saw an opportunity to build something meaningful. While exploring this space, Arvind discovered the esports industry and its massive potential in India. During this phase, he met Anshul, who was deeply involved in gaming and had strong hands-on knowledge of esports and competitive play. With Anshul’s deep understanding of gaming and Arvind’s expertise in finance, business strategy, and scaling companies, they decided to work together. Their shared vision was clear: to turn gaming passion into a structured, professional, and sustainable ecosystem. This collaboration led to the birth of Medaan Esports — built to create fair opportunities, organized competition, and long-term growth for Indian esports.",
  founders: [
    { 
      name: "Arvind Singh Rajpurohit", 
      role: "Founder | Strategy, Finance & Vision",
      bio: "Arvind is the Founder and driving force behind Medaan Esports, responsible for the company’s strategy, financial planning, and long-term vision. With a strong business background, he brings deep financial intelligence, market insight, and entrepreneurial thinking to the esports industry. Known for his exceptional communication skills, Arvind leads partnerships, investor relations, and brand positioning with clarity and professionalism. A professional investor and 1st Prize winner in a Financial Olympiad, he focuses on building scalable business models, sustainable revenue systems, and long-term enterprise value. His core mission is to transform Medaan Esports into a globally reputable esports organization.",
      image: "https://medaan-esports-2.vercel.app/images/Arvind%20Singh%20Rajpurohit.png"
    },
    { 
      name: "Anshul Agarwal", 
      role: "Co-Founder",
      bio: "Anshul Agarwal is the Co-Founder and driving force behind Medaan Esports. He is responsible for the company’s strategy, along with planning and overseeing scrims, tournaments, and other internal operations. With a strong esports background, he brings deep industry knowledge, an understanding of trends, and a clear vision to take Medaan Esports to the global level. Known for his exceptional problem-solving skills and versatile nature, Anshul manages all internal operations of the company and also leads the social media division, handling strategy and content. A professional esports athlete with strong entrepreneurial understanding and shortlisted for GSEA, he is focused on scaling Medaan Esports into a global organization. He is passionate about building India’s next major competitive esports ecosystem.",
      image: "https://medaan-esports-2.vercel.app/images/Anshul%20Agarwal.png"
    },
  ],
  management: [
    { 
      name: "Hem Deo", 
      role: "Head – BGMI Operations",
      bio: "Hem Deo leads the BGMI division at Medaan Esports, overseeing tournaments and scrims management with extensive hands-on industry experience. Known for strong decision-making and operational expertise, he ensures smooth execution and high competitive standards. A professional gamer, live streamer, and content creator, Hem brings deep in-game understanding to esports operations alongside technical game development skills.",
      image: "https://medaan-esports-2.vercel.app/images/Hem%20Deo%20Head%20-%20BGMI%20Operations.png"
    },
    { 
      name: "Uday Khandelwal", 
      role: "Team Manager",
      bio: "Uday is a disciplined and results-driven Esports Manager with hands-on experience in managing multiple competitive teams. Currently, he independently manages four esports teams, overseeing tournament planning, team operations, scheduling, and player coordination. Known for strong leadership and decision-making under pressure, Uday focuses on building structured systems and professional team environments.",
      image: "https://medaan-esports-2.vercel.app/images/Uday%20khandelwal.png"
    }
  ],
  socials: {
    instagramBgmi: "https://www.instagram.com/medaanesports.bgmi?igsh=N3FldXl6bmIycG1p",
    instagramFreeFire: "https://www.instagram.com/medaanesports.freefire?igsh=YzFpanN2bGhlazUx",
    youtube: "https://youtube.com/@medaanesports?si=_1eJdvVzsr674S93",
    discord: "https://discord.gg/F5SJmyG6",
    whatsapp: "https://chat.whatsapp.com/DG9XWeuWCmf44cQUfSI9SW"
  }
};

export const PROBLEMS_SOLVED = [
  { title: "Fair Payment System", desc: "Transparent and trusted payments for players." },
  { title: "Fast Distributions", desc: "Prize pools and winnings are delivered quickly and on time." },
  { title: "Easy Connectivity", desc: "Seamless coordination between players, teams, and organizers." },
  { title: "Affordable Practice", desc: "Structured, low-cost scrims for consistent competitive growth." }
];

export const UNIQUE_POINTS = [
  { title: "Government Linked", desc: "Adds credibility, compliance, and long-term trust." },
  { title: "Fast Platform", desc: "Designed for quick access, smooth operations, and better UX." },
  { title: "Multi-Sector", desc: "Active in media, team formation, scrims, merch, and branding." }
];

export const GOALS = {
  shortTerm: [
    "Build our own bespoke esports platform",
    "Strengthen and expand the core team",
    "Capture a major share of BGMI and Free Fire scrims market in India",
    "Become a well-known platform in the esports industry"
  ],
  longTerm: [
    "Expand to international esports markets",
    "Build professional teams under the Medaan banner",
    "Establish a physical HQ and office",
    "Become a global leader in the scrims and tournament market",
    "Build the biggest bootcamp for players and content creators"
  ]
};

export const TOURNAMENTS: Tournament[] = [
  {
    id: '1',
    title: 'Free Fire Tournament',
    game: 'Free Fire',
    date: '2025-06-28',
    prizePool: '₹1,00,000',
    status: TournamentStatus.COMPLETED,
    image: 'https://medaan-esports-2.vercel.app/images/Free%20Fire%20tournament%20has%20been%20completed%20with%20prizepool%201lakh%20rupees.png'
  },
  {
    id: '2',
    title: 'BGMI Tournament',
    game: 'BGMI',
    date: '2025-10-26',
    prizePool: '₹15,000',
    status: TournamentStatus.COMPLETED,
    image: 'https://medaan-esports-2.vercel.app/images/Bgmi%20tournament%20has%20been%20completed%20with%2015k%20prizepool%20rupees.png'
  },
  {
    id: '3',
    title: 'Valorant Championship',
    game: 'Valorant',
    date: 'Coming Soon',
    prizePool: '₹20,000',
    status: TournamentStatus.UPCOMING,
    image: 'https://images.unsplash.com/photo-1592155931584-901ac15763e3?q=80&w=2075&auto=format&fit=crop'
  },
  {
    id: '4',
    title: 'Call of Duty Challenge',
    game: 'Call of Duty',
    date: 'Coming Soon',
    prizePool: '₹15,000',
    status: TournamentStatus.UPCOMING,
    image: 'https://medaan-esports-2.vercel.app/images/call-of-duty-pictures-win%20prize%2023.jpg'
  },
  {
    id: '5',
    title: 'Chess Masters',
    game: 'Chess',
    date: 'Coming Soon',
    prizePool: '₹10,000',
    status: TournamentStatus.UPCOMING,
    image: 'https://images.unsplash.com/photo-1586165368502-1bad197a6461?q=80&w=2158&auto=format&fit=crop'
  },
  {
    id: '6',
    title: 'Pokémon Unite League',
    game: 'Pokémon Unite',
    date: 'Coming Soon',
    prizePool: '₹7,500',
    status: TournamentStatus.UPCOMING,
    image: 'https://images.unsplash.com/photo-1613771404784-3a5686aa2be3?q=80&w=2069&auto=format&fit=crop'
  },
  {
    id: '7',
    title: 'Minecraft Builders Cup',
    game: 'Minecraft',
    date: 'Coming Soon',
    prizePool: '₹5,000',
    status: TournamentStatus.UPCOMING,
    image: 'https://medaan-esports-2.vercel.app/images/minecraft-background-pproject%20image%20win%20prize.jpg'
  }
];

export const TEAMS: Team[] = [
  {
    id: '1',
    name: "ME Aggressive (Medaan Esport's Aggressive)",
    logo: 'https://medaan-esports-2.vercel.app/images/Logo.jpg',
    roster: [
      { id: '101', name: 'Akshat', role: 'IGL of team', ign: 'ME KHUNI', image: 'https://medaan-esports-2.vercel.app/images/Akshat.png' },
      { id: '102', name: 'Subhranil Chakraborty', role: 'Secondary Rusher', ign: 'ME SUPER', image: 'https://medaan-esports-2.vercel.app/images/subhranil%20Chakraborty.png' },
      { id: '103', name: 'Arman Roy', role: 'Primary Rusher', ign: 'ME SHINOK', image: 'https://medaan-esports-2.vercel.app/images/Arman%20roy.png' },
      { id: '104', name: 'Taj Ali', role: 'Sniper', ign: 'ME ALI', image: 'https://medaan-esports-2.vercel.app/images/Anurag%20sahota.png' },
      { id: '105', name: 'Kishan Patel', role: 'Allrounder', ign: 'ME ASUR', image: 'https://medaan-esports-2.vercel.app/images/kishan%20Patel.png' },
    ],
    achievements: []
  }
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Daily Scrims',
    description: 'High-quality practice matches scheduled daily for Tier 1, T2, and T3 teams.',
    icon: 'target'
  },
  {
    id: '2',
    title: 'Competitive Tournaments',
    description: 'Fair play, professionally managed tournaments with guaranteed prize pools.',
    icon: 'trophy'
  },
  {
    id: '3',
    title: 'Team & Player Development',
    description: 'Lineup formation, coaching, and management to help amateur teams go pro.',
    icon: 'users'
  },
  {
    id: '4',
    title: 'Community-driven Events',
    description: 'Esports events driven by the community for competitive gaming communities.',
    icon: 'share'
  }
];

export const UPCOMING_SERVICES: Service[] = [
  {
    id: '5',
    title: 'Merchandise Online Store',
    description: 'Online store for custom jerseys, gaming gear, and esports apparel.',
    icon: 'shopping-bag'
  },
  {
    id: '6',
    title: 'Gaming Online School',
    description: 'Online courses and coaching for aspiring professional gamers.',
    icon: 'academic-cap'
  },
  {
    id: '7',
    title: 'International Collaborations',
    description: 'Collaborations with global organizers for international exposure.',
    icon: 'globe'
  },
  {
    id: '8',
    title: 'On Deck',
    description: 'Entry into all competitive esports games very soon.',
    icon: 'fast-forward'
  }
];

export const TARGET_AUDIENCE = [
    "Tier-2 & Tier-3 Esports players",
    "Semi-Professional Teams",
    "Competitive gaming communities",
    "All Competitive Gamers"
];

export const PARTNERS: Partner[] = [
  { 
    id: '1', 
    name: 'Urban Loft', 
    logo: 'https://ui-avatars.com/api/?name=Urban+Loft&background=fff&color=000',
    role: '',
    url: 'https://urbanloft.space/'
  },
  { 
    id: '2', 
    name: 'NS Esports', 
    logo: 'https://ui-avatars.com/api/?name=NS+Esports&background=fff&color=000',
    role: 'Community Partner',
    url: ''
  },
  { 
    id: '3', 
    name: 'Sirsa Ka Ladka', 
    logo: 'https://ui-avatars.com/api/?name=Sirsa+Ka+Ladka&background=fff&color=000',
    role: 'Social Media Partner',
    url: ''
  },
  { 
    id: '4', 
    name: 'Surat Esports', 
    logo: 'https://ui-avatars.com/api/?name=Surat+Esports&background=fff&color=000',
    role: 'Community Partner',
    url: ''
  },
  { 
    id: '5', 
    name: 'Revolution Esports', 
    logo: 'https://ui-avatars.com/api/?name=Revolution+Esports&background=fff&color=000',
    role: 'Community Partner',
    url: ''
  },
  { 
    id: '6', 
    name: 'Codex Esports', 
    logo: 'https://ui-avatars.com/api/?name=Codex+Esports&background=fff&color=000',
    role: 'Community Partner',
    url: ''
  },
  { 
    id: '7', 
    name: 'Sequence Esports', 
    logo: 'https://ui-avatars.com/api/?name=Sequence+Esports&background=fff&color=000',
    role: 'Community Partner',
    url: ''
  },
];

export const COLLABORATIONS: Partner[] = [
    { id: 'col1', name: 'Sirsa Ka Ladka', logo: '', role: '' },
    { id: 'col2', name: 'Being Gamer SK', logo: '', role: '' },
    { id: 'col3', name: 'Sharp FF', logo: '', role: '' },
    { id: 'col4', name: 'Lapid', logo: '', role: '' },
    { id: 'col5', name: 'Andy', logo: '', role: '' },
    { id: 'col6', name: 'Hammer', logo: '', role: '' },
];
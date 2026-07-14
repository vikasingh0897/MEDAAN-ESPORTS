export enum TournamentStatus {
  UPCOMING = 'Coming Soon',
  ONGOING = 'Ongoing',
  COMPLETED = 'Completed'
}

export interface Tournament {
  id: string;
  title: string;
  game: string;
  date: string;
  prizePool: string;
  status: TournamentStatus;
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  ign: string; // In-game name
  image?: string;
}

export interface Team {
  id: string;
  name: string;
  logo: string;
  roster: TeamMember[];
  achievements: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
  role?: string;
  url?: string;
}
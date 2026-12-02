export type DomainTab = 'cinema' | 'politics' | 'philosophy' | 'awards';

export interface CrossLinkNode {
  id: string;
  targetDomain: DomainTab;
  targetNodeId: string;
  label: string;
  contextSnippet: string;
}

export type AwardInstitution =
  | 'National Film Awards'
  | 'Nandi Awards'
  | 'Filmfare Awards South'
  | 'SIIMA'
  | 'CineMAA Awards'
  | 'State Recognition';

export interface AwardItem {
  id: string;
  name: string;
  category: string;
  year: number;
  filmOrEvent: string;
  institution: AwardInstitution;
  /** Official institution logo / emblem (local asset). */
  imagePath?: string;
  /** How the logo should be presented: on a light plate (dark artwork), on dark, or as a full-bleed photo. */
  logoBackground?: 'light' | 'dark' | 'cover';
}

export interface CinemaNode {
  id: string;
  title: string;
  releaseYear: number;
  director: string;
  characterName: string;
  aspectRatio: '21/9' | '16/9';
  boxOfficeImpact: string;
  culturalMetric: string;
  summary: string;
  coverImage: string;
  titleLogo?: string;
  trailerUrl?: string;
  musicUrl?: string;
  sociopoliticalFlag: boolean;
  sociopoliticalContext?: string;
  awards?: AwardItem[];
  crossLinks: CrossLinkNode[];
}

export interface AssemblyStats {
  seatsContested?: number;
  seatsWon?: number;
  voteShare?: string;
  role?: string;
  constituency?: string;
}

export type PoliticalMilestoneType =
  | 'foundation'
  | 'manifesto'
  | 'campaign'
  | 'victory'
  | 'speech'
  | 'governance'
  | 'initiative'
  | 'protest'
  | 'advocacy'
  | 'election'
  | 'alliance'
  | 'appointment';

/** Who ran the programme: the party (Jana Sena) or the AP Government (Deputy CM office). */
export type PoliticalOrigin = 'party' | 'government';

export interface PoliticalNode {
  id: string;
  title: string;
  /** Short official programme name, e.g. "Palle Panduga". */
  programName?: string;
  /** Telugu name of the programme, e.g. "పల్లె పండుగ". */
  programNameTelugu?: string;
  eraYear: string;
  date?: string;
  milestoneType: PoliticalMilestoneType;
  origin?: PoliticalOrigin;
  summary: string;
  keyTakeaways: string[];
  heroQuote: string;
  mediaUrl?: string;
  assemblyStats?: AssemblyStats;
  crossLinks: CrossLinkNode[];
}

export interface PhilosophyNode {
  id: string;
  title: string;
  authorOrSource: string;
  category: 'literature' | 'martial-arts' | 'agrarian' | 'revolutionary';
  quote: string;
  corePrinciples: string[];
  overview: string;
  coverImage: string;
  crossLinks: CrossLinkNode[];
}

export interface CareerSplinePoint {
  year: number;
  cinemaImpact: number; // 0 to 100
  politicalInfluence: number; // 0 to 100
  label: string;
  domain: DomainTab;
  targetNodeId: string;
}

export interface TributeClip {
  id: string;
  title: string;
  era: string;
  videoSrc: string;
  quoteText: string;
  subtitle: string;
  domain: DomainTab;
  targetNodeId: string;
}

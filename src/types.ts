/**
 * Types representing Mourtala Gueye's personal portfolio structures.
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'web' | 'flutter' | 'embedded' | 'c-prog';
  tags: string[];
  image: string;
  githubUrl?: string;
  demoUrl?: string;
  features: string[];
  metrics?: string; // For premium impact (e.g. "+40% performance", "Zero latency package")
}

export interface TimelineItem {
  id: string;
  year: string;
  role: string;
  companyOrOrg: string;
  description: string;
  highlightTags: string[];
}

export interface TerminalLog {
  text: string;
  type: 'input' | 'output' | 'error' | 'success' | 'system';
}

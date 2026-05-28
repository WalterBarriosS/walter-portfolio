export type Project = {
  title: string;
  category: string;
  description: string;
  impact: string;
  technologies: string[];
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  description: string;
  achievements: string[];
};

export type TechnologyGroup = {
  title: string;
  items: string[];
};
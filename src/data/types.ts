export interface PersonContact {
  name: string;
  title: string;
  phone: string;
  email: string;
}

export interface GrievanceContact extends PersonContact {
  url: string;
}

export interface OfficeCard {
  id: string;
  category: string;
  name: string;
  name_en: string;
  kind: string;
  location: string;
  location_from: string;
  district: string;
  province: string;
  phone: string;
  toll_free: string;
  fax: string;
  whatsapp: string;
  email: string;
  website: string;
  office_head: PersonContact;
  spokesperson: PersonContact;
  information_officer: PersonContact;
  grievance: GrievanceContact;
  status: string;
  source: string;
  read_on: string;
}

export interface DirectoryPayload {
  read_on: string;
  total: number;
  live_count: number;
  category_counts: Record<string, number>;
  cards: OfficeCard[];
}

export type PolicyDomain =
  | "Cybersecurity"
  | "Data & Privacy"
  | "Digital Governance"
  | "Telecom & Spectrum"
  | "Right to Information"
  | "Fintech & Payments";

export interface TechPolicy {
  id: string;
  title: string;
  titleNe: string;
  yearBS: string;
  yearAD: string;
  domain: PolicyDomain;
  status: "Enacted Act" | "National Policy" | "Strategic Framework" | "Regulatory Directive";
  summary: string;
  keyProvisions: string[];
  whoItAppliesTo: string;
  leadBodyName: string;
  leadBodyId?: string;
  officialPortalLabel: string;
  officialPortalUrl: string;
}

import {
  Antenna, BrainCircuit, ChartNoAxesCombined, Globe, IdCard, Landmark,
  Library, MessagesSquare, Phone, Radio, ShieldCheck, Wallet, Wifi, type LucideIcon,
} from "lucide-react";

const topics: Record<string, LucideIcon> = {
  "digital-government": Landmark,
  "citizen-services": IdCard,
  "privacy-and-cyber-security": ShieldCheck,
  "digital-payments": Wallet,
  "business-and-foreign-currency": Globe,
  "internet-and-broadband": Wifi,
  "telecom-services": Phone,
  "phones-equipment-and-towers": Antenna,
  "radio-spectrum": Radio,
  "media-and-social-networks": MessagesSquare,
  "ai-and-new-technology": BrainCircuit,
  "shares-and-insurance": ChartNoAxesCombined,
};

export function TopicIcon({ topic }: { topic: string }) {
  const Icon = topics[topic] ?? Library;
  return <Icon size={17} aria-hidden="true" />;
}

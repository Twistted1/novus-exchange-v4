import { Article, Author, SigningAuthorType } from "../types";

export const AUTHORS: Record<SigningAuthorType, Author> = {
  "Novus AI": {
    name: "Novus AI",
    role: "Novus AI",
    avatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80",
    title: "Autonomous Intelligence Engine v4.2",
    bio: "Automated machine intelligence synthesising satellite telemetry, shipping manifests, financial clearing logs, and sovereign trade telemetry in real time."
  },
  "Marcio": {
    name: "Marcio",
    role: "Marcio",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
    title: "Chief Investigative Director & Editor-in-Chief",
    bio: "Senior geopolitical researcher and editor at Novus Exchange, investigating asymmetric power networks, sovereign statecraft, and resource diplomacy."
  },
  "Guest": {
    name: "Guest Correspondent",
    role: "Guest",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
    title: "Contributing Senior Analyst & Field Envoy",
    bio: "Independent sovereign analyst, field researcher, and intelligence fellow contributing investigative field dispatches via the Novus open reporting wire."
  }
};

export const ARTICLES_DATA: Article[] = [];

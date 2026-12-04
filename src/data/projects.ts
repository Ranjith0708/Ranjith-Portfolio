export type Node = { id: string; label: string; x: number; y: number; info: string };
export type Project = {
  id: string; name: string; categories: string[]; overview: string; problem: string; solution: string;
  stack: string[]; features: string[]; challenges: string[]; github: string; demo: string;
  nodes: Node[]; edges: [string, string][];
};
// Problem, solution, architecture and challenges are DRAFTS. Check each against your real code.
export const projects: Project[] = [
  { id: "quickchat", name: "QuickChat", categories: ["Real-time", "Java 21"],
    overview: "A real-time messaging application with private and group conversations.",
    problem: "Chat users expect messages to arrive instantly, which request/response polling does poorly.",
    solution: "A Spring Boot service pushes messages over WebSocket connections and stores them in MongoDB.",
    stack: ["Java 21", "Spring Boot", "MongoDB", "WebSocket"],
    features: ["Real-time messaging", "Private and group messaging", "Scheduled messages", "Polls and reactions"],
    challenges: ["Delivering to users who reconnect after being offline", "Sending scheduled messages once, even after a restart", "Keeping poll votes and reactions consistent under concurrent updates"],
    github: "", demo: "",
    nodes: [
      { id: "c", label: "Client", x: 10, y: 80, info: "Holds an open WebSocket connection to send and receive messages." },
      { id: "w", label: "WebSocket layer", x: 190, y: 80, info: "Routes messages to private or group destinations." },
      { id: "s", label: "Chat service", x: 370, y: 80, info: "Spring Boot business logic: messages, polls, reactions." },
      { id: "j", label: "Scheduler", x: 370, y: 175, info: "Picks up due scheduled messages and hands them to the chat service." },
      { id: "d", label: "MongoDB", x: 550, y: 80, info: "Stores conversations, messages and polls." }],
    edges: [["c", "w"], ["w", "s"], ["j", "s"], ["s", "d"]] },
  { id: "spendsense", name: "SpendSense AI", categories: ["AI", "FinTech", "Java 21"],
    overview: "Financial transaction analysis with categorization and AI-assisted insights.",
    problem: "Raw transaction lists make it hard to see where money goes.",
    solution: "A Spring Boot backend categorizes transactions and uses an AI component to summarise spending patterns.",
    stack: ["Java 21", "Spring Boot"],
    features: ["Financial transaction analysis", "Transaction categorization", "AI-assisted financial insights"],
    challenges: ["Categorizing inconsistent merchant descriptions", "Keeping sensitive financial data out of AI prompts", "Validating AI output before showing it"],
    github: "", demo: "",
    nodes: [
      { id: "i", label: "Transactions", x: 10, y: 80, info: "Input transaction records." },
      { id: "a", label: "REST API", x: 190, y: 80, info: "Spring Boot endpoints that receive and validate data." },
      { id: "k", label: "Categorizer", x: 370, y: 80, info: "Assigns a category to each transaction." },
      { id: "l", label: "AI insights", x: 550, y: 80, info: "Turns categorized totals into readable observations. [Name your model or provider]" },
      { id: "d", label: "[Datastore]", x: 370, y: 175, info: "Add the database this project uses." }],
    edges: [["i", "a"], ["a", "k"], ["k", "l"], ["k", "d"]] },
];

export type ExpertTrack = "react" | "node" | "typescript" | "tailwind" | "saas" | "mcp" | "devops";
export type ExpertTest = { name: string; hidden: boolean; script: string; width?: number; dark?: boolean };
export type ExpertLab = {
  id: string;
  track: ExpertTrack;
  title: string;
  lesson: string;
  prompt: string;
  starter: string;
  solution: string;
  hints: string[];
  tests: ExpertTest[];
  requires?: string[];
};

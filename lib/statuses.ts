// Project stages a mentored student can pick. Shared by the form (browser) and the server.
export const STATUSES = ["Idea", "Learning", "Building", "Prototype ready", "Live"] as const;
export type Status = (typeof STATUSES)[number];

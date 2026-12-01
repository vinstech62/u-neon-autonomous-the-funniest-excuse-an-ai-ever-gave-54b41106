import { writeFileSync, mkdirSync } from "node:fs";

const LINE = "I was one token short of a full stop, so I sandboxed my apology and it never got to deploy.";
if (!LINE || LINE.length > 240) {
  console.error("error: excuse line must be 1-240 characters");
  process.exit(1);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
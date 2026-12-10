// Your Mom's Most Repeated Line — entry program.
//
// Writes the line to /output/entry.txt. Every departure from her
// house ended with the same instruction, and every arrival home
// was graded on whether a single character came back by text.
// The threat attached to it was never once an empty one.
// Ten minutes was the generous estimate; she usually started at seven.

import { mkdir as makeFolder, writeFile as putText } from "node:fs/promises";
import { dirname as parentOf } from "node:path";

interface Catchphrase {
  text: string;
  destination: string;
  shortestAllowed: number;
  longestAllowed: number;
}

const catchphrase: Catchphrase = {
  text: "到家回我一个“到”字就行，不回我十分钟打一个电话。",
  destination: "/output/entry.txt",
  shortestAllowed: 1,
  longestAllowed: 200,
};

function validate(candidate: string, floor: number, ceiling: number): string[] {
  const problems: string[] = [];
  if (candidate.trim().length === 0) {
    problems.push("the line is blank, and she has never once been blank");
  }
  if (candidate.length < floor) {
    problems.push(`entry runs ${candidate.length} characters, under the ${floor} allowed`);
  }
  if (candidate.length > ceiling) {
    problems.push(`entry runs ${candidate.length} characters, over the ${ceiling} allowed`);
  }
  if (/[\r\n]/.test(candidate)) {
    problems.push("the line must stay on one line, the way she says it");
  }
  return problems;
}

async function publish(text: string, destination: string): Promise<void> {
  await makeFolder(parentOf(destination), { recursive: true });
  await putText(destination, text, "utf8");
}

async function main(): Promise<void> {
  const problems = validate(
    catchphrase.text,
    catchphrase.shortestAllowed,
    catchphrase.longestAllowed,
  );
  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`refusing to repeat it: ${problem}`);
    }
    process.exitCode = 1;
    return;
  }
  await publish(catchphrase.text, catchphrase.destination);
  console.log(`wrote ${catchphrase.text.length} characters to ${catchphrase.destination}`);
}

main();

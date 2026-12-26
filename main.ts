// One line said to an alarm clock, written for the make.fun bounty
// "One Line You Say to Your Alarm Clock".
//
// The joke is surrender with conditions: the alarm wins the argument
// about leaving the bed, but the body negotiates the smallest possible
// definition of "up". Brushing your teeth while seated on the closed
// toilet lid is that definition — technically vertical, spiritually
// still horizontal, and recognisable to anyone who has ever done the
// morning routine at half power.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Fine, I'm up — now watch me brush my teeth sitting on the closed toilet lid.";

const MAX_LINE_CHARS = 160;

function checkLine(value: string): void {
  if (value.trim().length === 0) {
    throw new Error("the line must not be empty");
  }
  if (value.length > MAX_LINE_CHARS) {
    throw new Error(`the line is ${value.length} characters, over the ${MAX_LINE_CHARS} cap`);
  }
  if (value.includes("\n")) {
    throw new Error("the line must stay on one line");
  }
}

function writeEntry(value: string): string {
  const target = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, value + "\n", "utf8");
  return target;
}

checkLine(line);
const writtenTo = writeEntry(line);
console.log(line);
console.log(`wrote ${line.length} characters to ${writtenTo}`);

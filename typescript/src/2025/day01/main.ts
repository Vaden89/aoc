import { readInputFile } from "../../../utils/index.ts";

const inputs = await readInputFile(import.meta.dir + "/input.txt");

const dialEntries = inputs.split("\n").filter((val) => String(val));

const START = 50;

function partOne(inputs: string[]): number {
  let password = 0;
  let dialPosition = START;

  inputs.forEach((element) => {
    const direction = element[0];
    const turnValue = Number(element.slice(1));

    if (direction === "L") {
      dialPosition = (((dialPosition - turnValue) % 100) + 100) % 100;
    } else if (direction === "R") {
      dialPosition = (dialPosition + turnValue) % 100;
    }

    password += dialPosition == 0 ? 1 : 0;
  });

  return password;
}

function partTwo(inputs: string[]): number {
  let password = 0;
  let dialPosition = START;

  inputs.forEach((element) => {
    const direction = element[0];
    let temp = dialPosition;
    const turnValue = Number(element.slice(1));

    for (let i = 1; i <= turnValue; i++) {
      if (direction == "L") {
        temp = (((temp - 1) % 100) + 100) % 100;
      } else {
        temp = (temp + 1) % 100;
      }
      if (temp == 0) password++;
    }

    if (direction === "L") {
      dialPosition = (((dialPosition - turnValue) % 100) + 100) % 100;
    } else {
      dialPosition = (dialPosition + turnValue) % 100;
    }
  });

  return password;
}

function main() {
  console.log(partOne(dialEntries));
  console.log(partTwo(dialEntries));
}

main();

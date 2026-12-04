import { readManuscript } from "./manuscript";

const manuscript = readManuscript("forfattarens-efterord.txt");

export const afterword = manuscript.complete([
  { id: "efterord", leaves: [{ kind: "afterword" }, manuscript.through(2)] },
  { id: "efterord-stugan", leaves: [manuscript.through(4), manuscript.through(6)] },
  { id: "efterord-underverk", leaves: [manuscript.through(7), manuscript.through(10, { signed: true })] },
]);

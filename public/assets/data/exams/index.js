// All complete mock exams. To add one: create exam2.js with the same shape, import it here,
// add the file to the SHELL list in sw.js, then run "npm test".
import { EXAM_1 } from "./exam1.js";

export const EXAMS = [EXAM_1];
export const examById = Object.fromEntries(EXAMS.map((e) => [e.id, e]));

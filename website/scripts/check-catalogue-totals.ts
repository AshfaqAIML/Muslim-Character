/**
 * Sanity check: catalogue totals as the seed will create them.
 * Run: npx tsx scripts/check-catalogue-totals.ts
 */
import { plannedBooks } from "../prisma/seed-data/planned-books";
import { catalogueCourses } from "../prisma/seed-data/catalogue";
import { ye01Book } from "../prisma/seed-data/ye01-book";
import { a02Book } from "../prisma/seed-data/a02-book";
import { ye03Book } from "../prisma/seed-data/ye03-book";
import { ye04Book } from "../prisma/seed-data/ye04-book";

const plannedChapters = plannedBooks.reduce((n, b) => n + b.chapters.length, 0);
const real = [ye01Book, a02Book, ye03Book, ye04Book];
const realChapters = real.reduce((n: number, b: any) => n + b.chapters.length, 0);

console.log("planned books:", plannedBooks.length);
console.log("planned chapters:", plannedChapters);
console.log("real books:", real.length, "chapters:", realChapters);
console.log("TOTAL books:", plannedBooks.length + real.length);
console.log("TOTAL chapters:", plannedChapters + realChapters);
console.log("courses:", catalogueCourses.length);
const retired = ["A02-01", "YE-01", "YE-03", "YE-04"];
console.log(
  "retired codes absent from planned placeholders:",
  retired.every((c) => !plannedBooks.some((b) => b.code === c)),
);
const orders = plannedBooks.map((b) => b.order).sort((a, b) => a - b);
console.log("unique order slots:", new Set(orders).size === orders.length);

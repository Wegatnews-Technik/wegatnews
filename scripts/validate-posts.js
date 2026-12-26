import { validatePosts } from "../lib/validate-posts.js";

const { count, errors, warnings } = validatePosts();
for (const warning of warnings) console.warn(`Warnung: ${warning}`);
for (const error of errors) console.error(error);
console.log(`${count} Artikel geprüft, ${errors.length} Fehler, ${warnings.length} Warnungen.`);
if (errors.length) process.exitCode = 1;

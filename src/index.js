import { generateMessage } from "./generator.js";

// Optional: allow "node src/index.js 5" to print 5 messages
const count = Number(process.argv[2]) || 1;

for (let i = 0; i < count; i++) {
  console.log("• " + generateMessage());
}
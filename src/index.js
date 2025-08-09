import { generateMessage } from "./generator.js";

const count = Number(process.argv[2]) || 1;

let lastMessage = "";

for (let i = 0; i < count; i++) {
  let message = generateMessage();

  // Keep generating until it's different from the last one
  while (message === lastMessage) {
    message = generateMessage();
  }

  console.log("• " + message);
  lastMessage = message;
}
# Random Message Generator

A simple Node.js program that outputs a random motivational message each time it runs.  
Each message is built from 3+ random components and selected from one of three templates based on a random number bucket (0–10, 11–20, 21–30).

## How It Works
- **Word Banks**: Lists of possible words for each category (emotion, result, action, etc.).
- **Templates**: Three sentence structures with placeholders like `${emotion}`.
- **Random Selection**: A number 0–30 chooses which template to use.
- **Filling Placeholders**: Each `${...}` is replaced with a random word from the matching list.
- **No Immediate Repeats**: The same message will not appear twice in a row.

## Usage
Run one message:
```bash
npm start

Run multiple messages:
```bash
node src/index.js 5

Example output:
• Determined and can be deeply rewarding if you keep moving forward.
• Hopeful? your dreams becomes a powerful shift when you make it a habit.
• Stay Brave—consistency makes it surprisingly simple.

## Requirements
• Node.js (v22+)
• npm

## Licence

MIT 

4) Save the file.  

---

## Step 21 — Commit the README
In your Terminal:
```bash
git add README.md
git commit -m "docs: add project README"
git push

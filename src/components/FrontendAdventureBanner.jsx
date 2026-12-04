import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { FaQuoteLeft } from 'react-icons/fa';
import { useTheme } from '../ThemeContext';

const ALL_DEV_QUOTES = [
  { text: 'First, solve the problem. Then, write the code.', author: 'John Johnson' },
  { text: 'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.', author: 'Martin Fowler' },
  { text: 'Clean code always looks like it was written by someone who cares.', author: 'Robert C. Martin' },
  { text: 'Make it work, make it right, make it fast.', author: 'Kent Beck' },
  { text: 'Simplicity is the soul of efficiency.', author: 'Austin Freeman' },
  { text: "Code is like humor. When you have to explain it, it's bad.", author: 'Cory House' },
  { text: 'It works on my machine.', author: 'Every Developer Ever 😄' },
  { text: 'The best error message is the one that never shows up.', author: 'Thomas Fuchs' },
  { text: 'Every great developer you know got there by solving problems they were unqualified to solve.', author: 'Patrick McKenzie' },
  { text: "Programming isn't about what you know; it's about what you can figure out.", author: 'Chris Pine' },
  { text: 'The most powerful tool we have as developers is automation.', author: 'Scott Hanselman' },
  { text: 'One of the best programming skills you can have is knowing when to walk away for a while.', author: 'Oscar Godson' },
  { text: 'Software is eating the world.', author: 'Marc Andreessen' },
  { text: 'The best way to predict the future is to implement it.', author: 'David Heinemeier Hansson' },
  { text: 'Talk is cheap. Show me the code.', author: 'Linus Torvalds' },
  { text: 'Before software can be reusable, it first has to be usable.', author: 'Ralph Johnson' },
  { text: 'Good software, like wine, takes time.', author: 'Joel Spolsky' },
  { text: 'Weeks of coding can save you hours of planning.', author: 'Unknown Developer' },
  { text: 'Debugging is twice as hard as writing the code in the first place.', author: 'Brian W. Kernighan' },
  { text: 'If debugging is the process of removing software bugs, then programming must be the process of putting them in.', author: 'Edsger Dijkstra' },
  { text: 'The art of debugging is figuring out what you really told your program to do rather than what you thought you told it to do.', author: 'Andrew Singer' },
  { text: "It's not a bug — it's an undocumented feature.", author: 'Anonymous Developer 😂' },
  { text: 'The computer is incredibly fast, accurate, and stupid.', author: 'Leo Cherne' },
  { text: 'Artificial intelligence is the new electricity.', author: 'Andrew Ng' },
  { text: 'Technology is best when it brings people together.', author: 'Matt Mullenweg' },
  { text: 'The web is more a social creation than a technical one.', author: 'Tim Berners-Lee' },
  { text: "The advance of technology is based on making it fit in so that you don't really even notice it.", author: 'Bill Gates' },
  { text: 'It has become appallingly obvious that our technology has exceeded our humanity.', author: 'Albert Einstein' },
  { text: 'Premature optimization is the root of all evil.', author: 'Donald Knuth' },
  { text: 'Programs must be written for people to read, and only incidentally for machines to execute.', author: 'Harold Abelson' },
  { text: 'The only way to go fast is to go well.', author: 'Robert C. Martin' },
  { text: 'Experience is the name everyone gives to their mistakes.', author: 'Oscar Wilde' },
  { text: 'Every line of code is a hypothesis.', author: 'Michael Feathers' },
  { text: 'There are only two hard things in Computer Science: cache invalidation and naming things.', author: 'Phil Karlton' },
  { text: 'Code never lies; comments sometimes do.', author: 'Ron Jeffries' },
  { text: "The most dangerous phrase in the language is: we've always done it this way.", author: 'Grace Hopper' },
  { text: 'In software, the most important thing is the interface. Everything else is implementation detail.', author: 'Scott Meyers' },
  { text: 'A good programmer looks both ways before crossing a one-way street.', author: 'Doug Linder' },
  { text: "JavaScript is the only language where people think it's okay to not learn it fully before using it.", author: 'Douglas Crockford' },
  { text: 'React makes it painless to create interactive UIs.', author: 'React Docs' },
  { text: 'First make it possible. Then make it beautiful. Then make it fast.', author: 'Michael Nygard' },
  { text: 'The best code is no code at all.', author: 'Jeff Atwood' },
  { text: "You don't have to be great to start, but you have to start to be great.", author: 'Zig Ziglar' },
  { text: "If it's not tested, it's broken.", author: 'Bruce Eckel' },
  { text: 'Measuring programming progress by lines of code is like measuring aircraft building progress by weight.', author: 'Bill Gates' },
  { text: 'Always code as if the guy who ends up maintaining your code will be a violent psychopath who knows where you live.', author: 'John Woods' },
  { text: 'The function of good software is to make the complex appear to be simple.', author: 'Grady Booch' },
  { text: "Software undergoes beta testing shortly before it's dead.", author: 'Anonymous' },
  { text: "The Internet is the world's largest library. It's just that all the books are on the floor.", author: 'John Allen Paulos' },
  { text: "An API that isn't comprehensible isn't usable.", author: 'James Gosling' },
];

function shuffleQuotes(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const QUOTE_LS_KEY = 'devQuoteQueue';

function getOrInitQuoteQueue() {
  try {
    const raw = localStorage.getItem(QUOTE_LS_KEY);
    if (raw) {
      const q = JSON.parse(raw);
      if (Array.isArray(q) && q.length > 0) return q;
    }
  } catch { /* ignore */ }
  const fresh = shuffleQuotes(ALL_DEV_QUOTES.map((_, i) => i));
  try { localStorage.setItem(QUOTE_LS_KEY, JSON.stringify(fresh)); } catch { /* ignore */ }
  return fresh;
}

function consumeNextQuote(currentText = '') {
  let queue = getOrInitQuoteQueue();
  let idx = queue.shift();
  if (queue.length === 0) queue = shuffleQuotes(ALL_DEV_QUOTES.map((_, i) => i));
  let picked = ALL_DEV_QUOTES[idx] || ALL_DEV_QUOTES[0];
  if (currentText && picked.text === currentText && ALL_DEV_QUOTES.length > 1) {
    idx = queue.shift();
    if (queue.length === 0) queue = shuffleQuotes(ALL_DEV_QUOTES.map((_, i) => i));
    picked = ALL_DEV_QUOTES[idx] || ALL_DEV_QUOTES[1];
  }
  try { localStorage.setItem(QUOTE_LS_KEY, JSON.stringify(queue)); } catch { /* ignore */ }
  return picked;
}

const WISDOM_ACCENT_COLORS = [
  '#00D4FF', '#7C3AED', '#F472B6', '#10B981', '#F59E0B', '#6366F1', '#C026D3', '#38BDF8',
];


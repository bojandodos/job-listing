import arcjet, {
  detectBot,
  fixedWindow,
  shield,
  tokenBucket,
} from "@arcjet/next";

export { detectBot, fixedWindow, shield, tokenBucket };

// Safely load the key
const ARCJET_KEY = process.env.ARCJET_KEY;

if (!ARCJET_KEY) {
  throw new Error(
    "❌ Missing ARCJET_KEY in environment variables (.env.local)"
  );
}

export default arcjet({
  key: ARCJET_KEY,
  rules: [],
});

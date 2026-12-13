// Per-visitor cap on AI chat questions. The free OpenRouter account allows
// 50 free-model requests a day for the whole site (reset 00:00 UTC), so one
// visitor (or a bot) could otherwise use every visitor's answers. The count
// lives in this browser only and resets with OpenRouter's UTC day. Once the
// shared quota is reported empty, it is remembered for the rest of the day so
// nobody keeps sending requests that can only fail.
export const VISITOR_DAILY_LIMIT = 8;
const KEY = "chat-quota";

const today = (now = new Date()) => now.toISOString().slice(0, 10);

const read = (now) => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && saved.day === today(now)) return saved;
  } catch {
    // Storage blocked or corrupted: start a fresh day
  }
  return { day: today(now), used: 0, siteEmpty: false };
};

const write = (state) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private mode or storage full: the cap simply doesn't persist
  }
};

// Why a question can't be sent now: "visitor_limit", "daily_limit" or null
export const quotaBlock = (now) => {
  const state = read(now);
  if (state.siteEmpty) return "daily_limit";
  if (state.used >= VISITOR_DAILY_LIMIT) return "visitor_limit";
  return null;
};

export const recordQuestion = (now) => {
  const state = read(now);
  write({ ...state, used: state.used + 1 });
};

export const recordSiteEmpty = (now) => {
  write({ ...read(now), siteEmpty: true });
};

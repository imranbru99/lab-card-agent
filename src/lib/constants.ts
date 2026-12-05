export const APP_NAME = "Lab Card";
export const APP_TAGLINE = "A kitchen card, a tool word, and one expected word.";
export const CAMERA_LINE = "Lab Card stores a card and does not open a camera.";
export const COOKIE = "lab_card_session";
export const THEME_KEY = "lab-card-theme";

export const IN_NOTE = "The card's word is in the note.";
export const NOT_IN_NOTE = "The card's word is not in the note.";

export const KITCHEN_TITLE = "Vinegar and baking soda";
export const KITCHEN_TOOL = "glass";
export const KITCHEN_WORD = "foam";
export const FOAM_NOTE = "A foam rose in the glass.";
export const STILL_NOTE = "The glass stayed still.";
export const KITCHEN_DETAIL =
  "The only card this desk describes. Baking soda and kitchen vinegar meet in an open drinking glass. The expected word is foam. An adult stays with a young learner. Do not heat the glass. Wipe the bench when you finish. Lab Card stores this card and does not open a camera.";

export const KITCHEN_STEPS = [
  "Set a clear drinking glass on the dry white bench.",
  "Add one level spoon of baking soda to the glass.",
  "Pour a short splash of kitchen vinegar into the glass.",
  "Step back and watch.",
  "Write one sentence about what you saw.",
];

export const ROLES = ["ADMIN", "STAFF", "USER"] as const;

export const ROLE_LABEL: Record<(typeof ROLES)[number], string> = {
  ADMIN: "Administrator",
  STAFF: "Staff",
  USER: "Learner",
};

export const ROLE_BLURB: Record<(typeof ROLES)[number], string> = {
  ADMIN: "Changes roles, deletes users, and switches the wordEnabled flag for the whole desk.",
  STAFF: "Reads every card, answers messages, and runs the job queue. Cannot edit roles or delete users.",
  USER: "Stores their own cards, ticks the ordered steps, and types an observation.",
};

export const CONTACT_TOPICS = ["Kitchen card", "Desk access", "wordEnabled", "Something else"] as const;

export const PUBLIC_PATHS = [
  "/",
  "/about",
  "/card",
  "/word",
  "/kitchen",
  "/features",
  "/pricing",
  "/blog",
  "/faq",
  "/contact",
  "/privacy",
  "/terms",
  "/disclaimer",
  "/accessibility",
  "/login",
  "/register",
];

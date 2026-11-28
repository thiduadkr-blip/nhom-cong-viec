var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// main.ts
var main_exports = {};
__export(main_exports, {
  default: () => NcvPlugin
});
module.exports = __toCommonJS(main_exports);

// i18n.ts
(function() {
  if (typeof window === "undefined") return;
  if (window.__lmhI18n) {
    try {
      window.__lmhI18n.ob.disconnect();
    } catch (e) {
    }
  }
  const LMH_EN = {
    // ── khối chính / thanh tiêu đề ──
    "h\u1ED3 s\u01A1 c\xF4ng vi\u1EC7c lmh": "LMH Work Files",
    "b\u1EA3n tin": "Briefing",
    "b\u1EA3n tin c\xF4ng vi\u1EC7c": "Work Briefing",
    "l\u1EC7ch": "mismatch",
    "\u0111\xE3 \u0111\u1ECDc h\u1EBFt": "all read",
    "tr\u1ED1ng": "empty",
    "h\u1EBFt vi\u1EC7c": "none left",
    "c\u1EA7n l\xE0m ngay": "due now",
    "c\u1EA7n x\u1EED l\xFD": "to process",
    "ch\u01B0a \u0111\u1ECDc": "unread",
    "xem chi ti\u1EBFt": "details",
    "a. c\u0103n c\u1EE9, ch\u1EC9 \u0111\u1EA1o": "A. Legal Basis & Directives",
    "b. \u0111i\u1EC1u h\xE0nh": "B. Administration",
    "c. \u0111\u1ED9i ng\u0169": "C. Staff",
    "d. chuy\xEAn m\xF4n": "D. Academic Affairs",
    "e. h\u1ECDc sinh, phong tr\xE0o, s\u1EF1 ki\u1EC7n": "E. Students, Movements & Events",
    "f. chuy\u1EC3n \u0111\u1ED5i s\u1ED1, csvc, ph\xE1p ch\u1EBF, ti\u1EBFp d\xE2n": "F. Digital Transformation, Facilities, Legal & Public Reception",
    "nhi\u1EC7m v\u1EE5 & \u0111\u1EBFn h\u1EA1n": "Tasks",
    "nhi\u1EC7m v\u1EE5": "Tasks",
    "l\u1ECBch tu\u1EA7n": "Weekly Schedule",
    "l\u1ECBch d\u1EA1y": "Teaching Schedule",
    "nh\u1EADt k\xFD l\xE0m vi\u1EC7c": "Work Log",
    "nh\u1EADt k\xFD": "Log",
    "v\u0103n b\u1EA3n \u0111\u1EBFn": "Incoming Docs",
    "v\u0103n b\u1EA3n": "documents",
    // ── trạng thái / badge ──
    "\u0111\xE3 \u0111\u1ECDc h\u1EBFt": "all read",
    "kh\xF4ng c\xF2n": "none left",
    "kh\u1EDBp": "in sync",
    "\u0111\xE3 c\xE0i": "installed",
    "ch\u01B0a c\xE0i \u0111\u1EB7t": "not installed",
    "s\u1EB5n s\xE0ng": "ready",
    "\u0111ang ch\u1EA1y": "running",
    "\u0111\xE3 d\u1EEBng": "stopped",
    "l\u1ED7i": "error",
    "xong": "done",
    "\u0111\xE3 xong": "done",
    "\u0111ang ki\u1EC3m tra": "checking",
    "\u0111ang t\u1EA3i": "loading",
    "\u0111ang l\u01B0u": "saving",
    "\u0111ang ghi": "writing",
    "\u0111ang x\u1EED l\xFD": "processing",
    "\u0111ang \u0111\u1ECDc": "reading",
    "\u0111ang ngh\u0129": "thinking",
    "\u0111ang g\u1EEDi l\xEAn zalo": "sending to Zalo",
    "\u0111ang qu\xE9t th\u01B0 m\u1EE5c \u0111\u1EC1": "scanning exam folder",
    "\u0111ang t\xECm trong b\u1ED9 n\xE3o": "searching the brain",
    "\u0111ang \u0111\u1ECDc kho": "reading the archive",
    "\u0111ang \u0111\u1ECDc s\u1ED5 tay": "reading the register",
    "\u0111ang \u0111\u1ECDc nh\u1EADt k\xFD": "reading the log",
    "\u0111ang ghi nh\u1EADt k\xFD": "writing the log",
    "\u0111ang ph\xE2n lo\u1EA1i": "classifying",
    "ai \u0111ang ph\xE2n lo\u1EA1i": "AI is classifying",
    "ch\u01B0a qu\xE9t h\xF4m nay": "not scanned today",
    "ch\u01B0a n\u1ED9p": "not submitted",
    "\u0111\xFAng m\u1EABu": "matches template",
    "s\u1EEDa m\u1ED9t ph\u1EA7n": "partly fixed",
    "\u0111\xE3 s\u1EEDa": "fixed",
    "\u0111\xE3 duy\u1EC7t": "approved",
    "\u0111\xE3 \u0111\u0103ng": "posted",
    "\u0111\xE3 tr\u1EA3 l\u1EDDi": "replied",
    "\u0111\xE3 x\u1EED l\xFD": "handled",
    "\u0111\xE3 \u0111\u1ECDc": "read",
    "\u0111\xE3 th\xEAm": "added",
    "\u0111\xE3 t\xEDch": "ticked",
    "\u0111\xE3 l\xE0m": "done",
    "\u0111\xE3 l\xE0m h\u1EBFt": "all done",
    "\u0111\xE3 l\xE0m g\u1EA7n \u0111\xE2y": "recently done",
    "s\u1EBD \u0111\u0103ng": "will post",
    "b\u1ECB ch\u1EB7n": "blocked",
    "qu\xE1 h\u1EA1n": "overdue",
    "qu\xE1": "overdue",
    "h\xF4m nay": "today",
    "ng\xE0y mai": "tomorrow",
    "h\u1EA1n h\xF4m nay": "due today",
    "\u0111\u1EBFn h\u1EA1n tu\u1EA7n n\xE0y": "due this week",
    "\u0111\u1EBFn h\u1EA1n trong 7 ng\xE0y": "due within 7 days",
    "vi\u1EC7c \u0111\u1EBFn h\u1EA1n": "due tasks",
    "c\u1EA3 ng\xE0y": "all day",
    // ── nút / hành động ──
    "t\xECm": "Search",
    "h\u1ECFi": "Ask",
    "g\u1EEDi": "Send",
    "ch\xE9p": "Copy",
    "m\u1EDF": "Open",
    "l\u01B0u": "Save",
    "hu\u1EF7": "Cancel",
    "h\u1EE7y": "Cancel",
    "\u0111\xF3ng": "Close",
    "xo\xE1": "Delete",
    "d\u1EEBng": "Stop",
    "qu\xE9t": "Scan",
    "t\u1EA3i": "Download",
    "t\u1EA3i t\u1EC7p": "Download files",
    "\u0111\u0103ng": "Post",
    "\u0111\u0103ng th\u1EADt": "Post for real",
    "\u0111\u0103ng vb": "Post docs",
    "\u0111\u0103ng l\xEAn trang": "Post to site",
    "ch\u1EA1y": "Run",
    "ch\u1EA1y qt": "Run flow",
    "ch\u1EA1y quy tr\xECnh": "Run workflow",
    "ch\u1EA1y th\u1EED": "Dry run",
    "ki\u1EC3m kho": "Check archive",
    "ki\u1EC3m trang": "Check site",
    "ki\u1EC3m tra l\u1EA1i": "Re-check",
    "ki\u1EC3m tra h\u1EC7 th\u1ED1ng": "System check",
    "m\u1EDF kho": "Open archive",
    "m\u1EDF th\u01B0 m\u1EE5c": "Open folder",
    "m\u1EDF th\u01B0 m\u1EE5c k\u1EBFt qu\u1EA3": "Open result folder",
    "m\u1EDF file word": "Open Word file",
    "m\u1EDF claude desktop": "Open Claude Desktop",
    "m\u1EDF t\u1EC7p nh\u1EADt k\xFD (notepad)": "Open log file (Notepad)",
    "xem b\xE1o c\xE1o": "View report",
    "xem tr\u01B0\u1EDBc": "Preview",
    "ti\u1EBFp t\u1EE5c": "Continue",
    "c\u1EADp nh\u1EADt": "Update",
    "l\xE0m m\u1EDBi": "Refresh",
    "hi\u1EC7n l\u1EA1i": "Show again",
    "b\u1ECF ch\u1ECDn": "Deselect",
    "b\u1ECF t\xEDch": "Untick",
    "ch\u1ECDn t\u1EA5t c\u1EA3": "Select all",
    "ch\u1ECDn t\u1EC7p g\u1EEDi": "Choose files to send",
    "ch\u1ECDn b\xE0i": "Choose lesson",
    "ch\u1ECDn tu\u1EA7n": "Choose week",
    "\u0111i \u0111\u1EBFn": "Go to",
    "\u0111\u1ECDc h\u1EBFt": "Mark all read",
    "g\u1EEDi y\xEAu c\u1EA7u": "Send request",
    "g\u1EEDi y\xEAu c\u1EA7u x\u1EED l\xFD": "Send processing request",
    "g\u1EEDi & m\u1EDF terminal": "Send & open Terminal",
    "l\u01B0u \u0111\xE3 ch\u1ECDn": "Save selected",
    "ki\u1EC3m tra": "Check",
    "s\u1EEDa \u0111\u1EC1": "Fix exam",
    "k\xFD c\u1EA3 \u0111\u1EC1 \u0111\xE3 ch\u1ECDn": "Sign selected exams",
    "ch\u1EC9 k\xFD \u0111\u1EC1 \u0111\xFAng m\u1EABu": "Sign matching exams only",
    "b\u1ECF qua c\xE1c \u0111\u1EC1 tin l\u1EA7n n\xE0y": "Skip IT exams this time",
    "so\u1EA1n tr\u1EA3 l\u1EDDi": "Draft reply",
    "so\u1EA1n docx": "Draft DOCX",
    "so\u1EA1n v\u0103n b\u1EA3n": "Draft document",
    "so\u1EA1n v\u0103n b\u1EA3n h\xE0nh ch\xEDnh": "Draft official document",
    "ghi nh\u1EADt k\xFD": "Write log",
    "ghi nh\u1EADt k\xFD ng\xE0y": "Daily log",
    "ghi nh\u1EADt k\xFD \u2192": "Write log \u2192",
    "ch\u1ED1t phi\xEAn l\xE0m vi\u1EC7c": "Close work session",
    "x\u1EED l\xFD inbox": "Process inbox",
    "ra \u0111\u1EC1 ki\u1EC3m tra": "Create exam",
    "m\u1EABu nhanh": "Quick templates",
    "cu\u1ED9c m\u1EDBi": "New chat",
    "qu\xE9t zalo": "Scan Zalo",
    "\u0111\u1EC1 xu\u1EA5t vi\u1EC7c": "Suggest tasks",
    "nh\u1EAFc nh\xF3m": "Remind group",
    "t\u1EA3i t\u1EC7p t\u1EEB zalo": "Download Zalo files",
    "th\xEAm c\xE1c vi\u1EC7c \u0111\xE3 ch\u1ECDn v\xE0o nhi\u1EC7m v\u1EE5": "Add selected items to Tasks",
    "m\u1EDF danh s\xE1ch v\xE0 nh\u1EAFc nh\xF3m": "Open list & remind group",
    "nh\u1EDD claude ki\u1EC3m tra \u0111\u1EC1 \u0111\xE3 k\xFD": "Ask Claude to check signed exams",
    "h\u1ECFi lmh code": "Ask LMH CODE",
    "xem nh\u1EADt k\xFD l\xE0m vi\u1EC7c": "View work log",
    "xem nh\u1EADt k\xFD c\u0169 (cu\u1ED1i file memory.md)": "View old log (end of memory.md)",
    "nh\u1EADp l\u1ECBch d\u1EA1y": "Enter teaching schedule",
    // ── thẻ / mục ──
    "kho v\u0103n b\u1EA3n m\u1EDBi": "New Docs",
    "l\u1EA5y v\u0103n b\u1EA3n": "Fetch Docs",
    "v\u0103n b\u1EA3n c\u1EA7n x\u1EED l\xFD": "Process Docs",
    "\u0111i\u1EC3m tin zalo": "Zalo Digest",
    "so\u1EA1n b\xE0i gi\u1EA3ng": "Lesson Planner",
    "duy\u1EC7t \u0111\u1EC1 ki\u1EC3m tra": "Exam Review",
    "duy\u1EC7t \u0111\u1EC1": "Exam Review",
    "t\xECm \xB7 h\u1ECFi trong b\u1ED9 n\xE3o": "Search \xB7 Ask",
    "b\u1EA3n \u0111\u1ED3 b\u1ED9 n\xE3o": "Brain map",
    "h\u1ECFi b\u1ED9 n\xE3o": "Ask the brain",
    "c\xE2u h\u1ECFi m\u1EABu": "Sample questions",
    "v\u1EEBa thay \u0111\u1ED5i trong b\u1ED9 n\xE3o": "Recently changed in the brain",
    "t\u1EC7p m\u1EDF g\u1EA7n \u0111\xE2y": "Recently opened files",
    "\u0111\u1EC1 ch\u01B0a n\u1ED9p": "Exams not submitted",
    "c\xF4ng vi\u1EC7c \u0111\xE3 l\xE0m": "Completed work",
    "c\u1EA7n l\xE0m": "To do",
    "\u0111\xE3 l\xE0m g\u1EA7n \u0111\xE2y": "Recently done",
    "tin g\u1EA7n nh\u1EA5t trong cu\u1ED9c tr\xF2 chuy\u1EC7n": "Latest message in the chat",
    "t\u1EEB l\u1EA7n qu\xE9t tr\u01B0\u1EDBc": "Since last scan",
    "c\xE1 nh\xE2n": "Personal",
    "nh\xF3m": "Groups",
    "t\u1EA5t c\u1EA3": "All",
    "ngu\u1ED3n": "Source",
    "n\u1ED9i dung": "Content",
    "n\u1ED9i dung ch\xEDnh": "Main content",
    "\u0111\u01B0\u1EDDng d\u1EABn": "Path",
    "m\u1EE9c": "Level",
    "lo\u1EA1i v\u0103n b\u1EA3n": "Document type",
    "c\u1EA5p k\xFD": "Signing level",
    "b\u1EA3n g\u1ED1c": "Original",
    "c\xF4ng v\u0103n": "Official letter",
    "quy\u1EBFt \u0111\u1ECBnh": "Decision",
    "k\u1EBF ho\u1EA1ch": "Plan",
    "b\xE1o c\xE1o": "Report",
    "bi\xEAn b\u1EA3n": "Minutes",
    "t\u1EDD tr\xECnh": "Submission",
    "gi\u1EA5y m\u1EDDi": "Invitation",
    "th\xF4ng b\xE1o": "Notice",
    "\u0111\u1EC1 \xE1n": "Project proposal",
    "hi\u1EC7u tr\u01B0\u1EDFng": "Principal",
    "ph\xF3 hi\u1EC7u tr\u01B0\u1EDFng": "Vice Principal",
    "t\u1ED5 tr\u01B0\u1EDFng": "Team leader",
    "tr\u1EA3 l\u1EDDi": "Reply",
    "l\u1ECBch s\u1EED": "History",
    "t\u1ED5ng k\u1EBFt tu\u1EA7n": "Weekly summary",
    "\u0111\u1EBFm ng\u01B0\u1EE3c": "Countdown",
    "bu\u1ED5i s\xE1ng (0\u201312 gi\u1EDD)": "Morning (0\u201312h)",
    "bu\u1ED5i chi\u1EC1u (t\u1EEB 12 gi\u1EDD)": "Afternoon (from 12h)",
    "in \u0111\u1EC1": "Print exam",
    "kh\xF4ng in": "No print",
    "thi tr\xEAn m\xE1y (kh\xF4ng in)": "Computer-based (no print)",
    "kho .md / g\u1ED1c": ".md archive / root",
    "b\xE1o c\xE1o phi\xEAn": "Session report",
    "b\xE1o c\xE1o phi\xEAn l\u1EA5y v\u0103n b\u1EA3n": "Fetch-session report",
    "nh\u1EADt k\xFD l\u1EA5y v\u0103n b\u1EA3n": "Fetch log",
    "nh\u1EADt k\xFD h\xF4m nay": "Today's log",
    "nh\u1EADt k\xFD ng\xE0y": "Daily log",
    "to\xE0n v\u0103n nh\u1EADt k\xFD phi\xEAn": "Full session log",
    "ai ph\xE2n lo\u1EA1i v\u0103n b\u1EA3n ch\u01B0a \u0111\u1ECDc": "AI: classify unread documents",
    "ki\u1EC3m tra h\u1EC7 th\u1ED1ng": "System check",
    // ── thông báo trống / gợi ý ──
    "ch\u01B0a c\xF3 nh\u1EADt k\xFD": "No log yet",
    "ch\u01B0a c\xF3 n\u1ED9i dung": "No content yet",
    "ch\u01B0a c\xF3 l\u1EA7n ch\u1EA1y n\xE0o": "No runs yet",
    "ch\u01B0a c\xF3 vi\u1EC7c n\xE0o xong": "Nothing done yet",
    "ch\u01B0a h\u1ECFi c\xE2u n\xE0o": "No questions asked yet",
    "kh\xF4ng c\xF3 nhi\u1EC7m v\u1EE5 n\xE0o": "No tasks",
    "kh\xF4ng c\xF2n vi\u1EC7c n\xE0o": "Nothing left",
    "kh\xF4ng c\xF3 tin n\xE0o kh\u1EDBp": "No matching messages",
    "kh\xF4ng c\xF3 d\xF2ng n\xE0o kh\u1EDBp b\u1ED9 l\u1ECDc": "No rows match the filter",
    "kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c": "Unreadable",
    "kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c kho .md": "Cannot read the .md archive",
    "kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c s\u1ED5 tay": "Cannot read the register",
    "l\u1ED7i \u0111\u1ECDc l\u1ECBch": "Schedule read error",
    "h\xF4m nay ch\u01B0a ch\u1EA1y l\u01B0\u1EE3t n\xE0o": "No runs today",
    "h\xF4m nay ch\u01B0a c\xF3 phi\xEAn l\u1EA5y v\u0103n b\u1EA3n n\xE0o": "No fetch sessions today",
    "ch\u01B0a c\xF3 l\u1ECBch. \u270F\uFE0F \u0111\u1EC3 nh\u1EADp": "No schedule. Click \u270F\uFE0F to enter",
    "c\xF2n vi\u1EC7c ph\u1EA3i xem": "Items still to review",
    "c\xE1c t\u1ED5 \u0111\xE3 n\u1ED9p \u0111\u1EE7 danh s\xE1ch": "All teams have submitted",
    "\u0111\xE3 \u0111\u1ECDc h\u1EBFt v\u0103n b\u1EA3n trong kho": "All archive documents read",
    "h\xF4m nay kh\xF4ng c\xF3 vi\u1EC7c qu\xE1 h\u1EA1n ho\u1EB7c \u0111\u1EBFn h\u1EA1n": "Nothing overdue or due today",
    "g\xF5 t\xEAn, s\u1ED1 hi\u1EC7u ho\u1EB7c t\u1EEB kho\xE1": "Type a name, number or keyword",
    // ── ô nhập (placeholder) ──
    "t\xECm trong to\xE0n vault: t\xEAn t\u1EC7p, n\u1ED9i dung note\u2026": "Search the whole vault: file names, note content\u2026",
    "h\u1ECFi b\u1ED9 n\xE3o\u2026 (enter g\u1EEDi \xB7 shift+enter xu\u1ED1ng d\xF2ng)": "Ask the brain\u2026 (Enter to send \xB7 Shift+Enter for new line)",
    "t\xECm theo s\u1ED1 k\xFD hi\u1EC7u / tr\xEDch y\u1EBFu / c\u01A1 quan\u2026": "Search by number / summary / agency\u2026",
    "t\xECm theo s\u1ED1 k\xFD hi\u1EC7u / tr\xEDch y\u1EBFu\u2026": "Search by number / summary\u2026",
    "t\xECm s\u1ED1 k\xFD hi\u1EC7u / tr\xEDch y\u1EBFu / c\u01A1 quan": "Search number / summary / agency",
    "t\xECm theo t\xEAn nh\xF3m / ng\u01B0\u1EDDi g\u1EEDi / n\u1ED9i dung\u2026": "Search by group / sender / content\u2026",
    "t\xECm theo t\xEAn \u0111\u1EC1 / t\u1ED5\u2026": "Search by exam / team\u2026",
    "t\xECm b\xE0i h\u1ECDc": "Search lessons",
    "nh\u1EADp y\xEAu c\u1EA7u": "Enter a request",
    "g\xF5 vi\u1EC7c r\u1ED3i enter \xB7 \u0111\u1EB7t h\u1EA1n: #mai  #15/11  #3n": "Type a task, press Enter \xB7 due: #tomorrow  #15/11  #3d",
    "m\xF4 t\u1EA3 n\u1ED9i dung v\u0103n b\u1EA3n": "Describe the document",
    "n\u01A1i nh\u1EADn (tu\u1EF3 ch\u1ECDn)": "Recipients (optional)",
    "c\u0103n c\u1EE9 ph\xE1p l\xFD (tu\u1EF3 ch\u1ECDn)": "Legal basis (optional)",
    "y\xEAu c\u1EA7u b\u1ED5 sung (tu\u1EF3 ch\u1ECDn)": "Additional requests (optional)",
    "ti\xEAu \u0111\u1EC1 / tr\xEDch y\u1EBFu": "Title / summary",
    // ── plugin Hồ sơ công việc ──
    "t\u1EA1o h\u1ED3 s\u01A1 c\xF4ng vi\u1EC7c m\u1EDBi": "Create new work file",
    "h\u1ED3 s\u01A1 m\u1EDBi": "New file",
    "nh\xF3m c\xF4ng vi\u1EC7c": "Work group",
    "n\u0103m h\u1ECDc": "School year",
    "n\u0103m h\u1ECDc m\u1EB7c \u0111\u1ECBnh": "Default school year",
    "n\u0103m h\u1ECDc cho t\u1EA5t c\u1EA3": "School year for all",
    "b\u1ECF tr\u1ED1ng n\u1EBFu nh\xF3m kh\xF4ng chia n\u0103m h\u1ECDc": "Leave empty if the group has no school years",
    "th\u01B0 m\u1EE5c con (tu\u1EF3 ch\u1ECDn)": "Subfolder (optional)",
    "chia l\u1EDBp n\u0103m h\u1ECDc": "Split by school year",
    "t\u1EA1o": "Create",
    "ch\u01B0a ch\u1ECDn nh\xF3m": "No group selected",
    "ph\xE2n lo\u1EA1i": "Classify",
    "ph\xE2n lo\u1EA1i file \u0111ang m\u1EDF": "Classify open file",
    "ph\xE2n lo\u1EA1i v\xE0o nh\xF3m c\xF4ng vi\u1EC7c": "Classify into a work group",
    "ph\xE2n lo\u1EA1i v\u0103n b\u1EA3n t\u1EA1m (th\u01B0 m\u1EE5c g\u1ED1c, 19. khac - tam)": "Classify temp documents (root folder, 19. KHAC - TAM)",
    "x\u1EBFp m\u1EE5c": "Sort into section",
    "thu g\u1ECDn": "Collapse",
    "thu g\u1ECDn / m\u1EDF r\u1ED9ng t\u1EA5t c\u1EA3 c\xE1c kh\u1ED1i a\u2013f": "Collapse / expand all blocks A\u2013F",
    "m\u1EDF th\u01B0 m\u1EE5c g\u1ED1c b\u1EB1ng windows explorer": "Open root folder in Windows Explorer",
    "m\u1EDF b\u1EB1ng windows explorer": "Open in Windows Explorer",
    "hi\u1EC7n file trong windows explorer": "Show file in Windows Explorer",
    "hi\u1EC7n trong c\xE2y th\u01B0 m\u1EE5c obsidian": "Reveal in Obsidian file tree",
    "ch\u1EDD ph\xE2n lo\u1EA1i": "awaiting classification",
    "ch\u1EDD x\u1EED l\xFD": "Pending",
    "m\u1EDBi th\xEAm 7 ng\xE0y": "Added in last 7 days",
    "m\u1EDBi th\u1EA3 v\xE0o th\u01B0 m\u1EE5c g\u1ED1c": "Newly dropped in root folder",
    "v\u0103n b\u1EA3n t\u1EA1m": "Temp documents",
    "v\u0103n b\u1EA3n h\u01B0\u1EDBng d\u1EABn": "Guidance documents",
    "v\u0103n b\u1EA3n tri\u1EC3n khai": "Implementation documents",
    "minh ch\u1EE9ng, b\xE1o c\xE1o": "Evidence & reports",
    "h\u01B0\u1EDBng d\u1EABn": "Guidance",
    "tri\u1EC3n khai": "Implementation",
    "minh ch\u1EE9ng": "Evidence",
    "nh\xF3m \u0111\xE3 ghim": "Pinned groups",
    "nh\xF3m kh\xE1c": "Other groups",
    "ghim l\xEAn \u0111\u1EA7u": "Pin to top",
    "b\u1ECF ghim": "Unpin",
    "thao t\xE1c kh\xE1c": "More actions",
    "t\xECm v\u0103n b\u1EA3n h\u01B0\u1EDBng d\u1EABn": "Find guidance documents",
    "t\xECm m\u1ECDi v\u0103n b\u1EA3n trong nh\xF3m": "Find all documents in group",
    "m\u1EDF file ch\u1EC9 d\u1EABn": "Open guide file",
    "t\u1EA1o h\u1ED3 s\u01A1 trong nh\xF3m": "Create file in group",
    "t\u1EA1o l\u1ECBch b\xE1o c\xE1o \u0111\u1ECBnh k\u1EF3": "Create periodic report schedule",
    "t\u1EA1o l\u1ECBch b\xE1o c\xE1o \u0111\u1ECBnh k\u1EF3 (tasknotes)": "Create periodic report schedule (TaskNotes)",
    "x\u1EBFp m\u1EE5c 1/2/3 cho file ch\u01B0a x\u1EBFp": "Sort unsorted files into sections 1/2/3",
    "xem th\u01B0 m\u1EE5c con": "View subfolders",
    "ch\u01B0a c\xF3 th\u01B0 m\u1EE5c con.": "No subfolders yet.",
    "t\xECm trong m\u1EE5c n\xE0y": "Search in this section",
    "th\u01B0 m\u1EE5c tr\u1ED1ng": "Empty folder",
    "ng\xE0y s\u1EEDa": "Date modified",
    "c\u1EE1": "Size",
    "lo\u1EA1i": "Type",
    "m\u1EDF trong obsidian": "Open in Obsidian",
    "m\u1EDF \u1EDF tab m\u1EDBi": "Open in new tab",
    "m\u1EDF b\u1EB1ng \u1EE9ng d\u1EE5ng m\u1EB7c \u0111\u1ECBnh": "Open with default app",
    "b\u1EA5m \u0111\u1EC3 xem c\xE1c t\u1EC7p trong th\u01B0 m\u1EE5c": "Click to show the files in this folder",
    "nh\xE0 tr\u01B0\u1EDDng": "School",
    "chi b\u1ED9": "Party cell",
    "h\u1ED3 s\u01A1 chi b\u1ED9": "Party cell files",
    "h\u1ED3 s\u01A1 tr\u01B0\u1EDDng": "School files",
    "h\u1ED3 s\u01A1 nh\xE0 tr\u01B0\u1EDDng": "School files",
    "th\u01B0 m\u1EE5c": "folders",
    "m\u1EDBi 7 ng\xE0y": "new in 7 days",
    "t\u1EC7p \u1EDF th\u01B0 m\u1EE5c g\u1ED1c chi b\u1ED9": "Files in party-cell root",
    "xem t\u1EC7p v\xE0 th\u01B0 m\u1EE5c con": "Show files and subfolders",
    "m\u1EDF th\u01B0 m\u1EE5c chi b\u1ED9 b\u1EB1ng windows explorer": "Open party-cell folder in Windows Explorer",
    "t\xECm v\u0103n b\u1EA3n chi b\u1ED9: t\xEAn, s\u1ED1 hi\u1EC7u, t\u1EEB kho\xE1": "Search party-cell documents: name, number, keyword",
    "th\u01B0 m\u1EE5c h\u1ED3 s\u01A1 chi b\u1ED9": "Party-cell folder",
    "m\u1EDF c\xE2y nh\xF3m c\xF4ng vi\u1EC7c": "Open work-group tree",
    "th\xEAm c\xF4ng vi\u1EC7c (tasknotes)": "Add task (TaskNotes)",
    "th\xEAm c\xF4ng vi\u1EC7c (l\u01B0u v\xE0o tasknotes)": "Add task (saved to TaskNotes)",
    "t\xECm v\u0103n b\u1EA3n trong nh\xF3m c\xF4ng vi\u1EC7c": "Find documents in work groups",
    "c\u1EADp nh\u1EADt file ch\u1EC9 d\u1EABn c\xE1c nh\xF3m": "Update group guide files",
    "t\xEAn vi\u1EC7c": "Task name",
    "h\u1EA1n": "Due",
    "h\u1EA1n l\u1EA7n \u0111\u1EA7u": "First due date",
    "ch\u01B0a c\xF3 h\u1EA1n": "No due date",
    "l\u1EB7p l\u1EA1i": "Repeat",
    "kh\xF4ng": "None",
    "h\u1EB1ng th\xE1ng": "Monthly",
    "h\u1EB1ng qu\xFD": "Quarterly",
    "h\u1EB1ng n\u0103m": "Yearly",
    "ghi ch\xFA": "Notes",
    "t\u1EA1o vi\u1EC7c l\u1EB7p": "Create recurring tasks",
    "b\xE1o c\xE1o th\xE1ng": "Monthly report",
    "b\xE1o c\xE1o qu\xFD": "Quarterly report",
    "b\xE1o c\xE1o s\u01A1 k\u1EBFt h\u1ECDc k\u1EF3 i": "Semester I interim report",
    "b\xE1o c\xE1o t\u1ED5ng k\u1EBFt n\u0103m h\u1ECDc": "End-of-year report",
    "quay l\u1EA1i": "Back",
    "x\xE1c nh\u1EADn chuy\u1EC3n": "Confirm move",
    "x\xE1c nh\u1EADn sao ch\xE9p": "Confirm copy",
    "ho\xE0n t\xE1c": "Undo",
    "ho\xE0n t\xE1c \u0111\u1EE3t chuy\u1EC3n file": "Undo last file move",
    "\u0111\u1EB7t c\xF9ng m\u1ED9t m\u1EE5c cho t\u1EA5t c\u1EA3": "Set the same section for all",
    "(gi\u1EEF g\u1EE3i \xFD)": "(keep suggestion)",
    "(b\u1ECF qua)": "(skip)",
    "(ch\u01B0a g\xE1n)": "(unassigned)",
    "th\u01B0 m\u1EE5c g\u1ED1c nh\xF3m c\xF4ng vi\u1EC7c": "Work-group root folder",
    "th\u01B0 m\u1EE5c ch\u1EDD x\u1EED l\xFD": "Pending folder",
    "th\u01B0 m\u1EE5c vi\u1EC7c d\u1EF1 ph\xF2ng": "Fallback task folder",
    "file nh\u1EADt k\xFD ho\xE0n t\xE1c": "Undo log file",
    "\u0111\u1ECDc n\u1ED9i dung khi ph\xE2n lo\u1EA1i": "Read content when classifying",
    // ── tên nhóm công việc 00–18 (tên hiển thị; tên thư mục thật không đổi) ──
    "c\u0103n c\u1EE9 chung": "General Basis",
    "nhi\u1EC7m v\u1EE5 n\u0103m h\u1ECDc \u2013 t\u1ED5ng k\u1EBFt": "School-Year Tasks & Review",
    "quy ch\u1EBF \u2013 quy \u0111\u1ECBnh": "Regulations & Rules",
    "\u0111\u1EA3m b\u1EA3o ch\u1EA5t l\u01B0\u1EE3ng": "Quality Assurance",
    "ki\u1EC3m tra n\u1ED9i b\u1ED9": "Internal Inspection",
    "b\xE1o c\xE1o c\xE1c t\u1ED5": "Team Reports",
    "b\xE1o c\xE1o \u0111\u1ECBnh k\u1EF3": "Periodic Reports",
    "\u0111\u1ED9i ng\u0169 \u2013 nh\xE2n s\u1EF1": "Staff & Personnel",
    "ch\u01B0\u01A1ng tr\xECnh \u2013 khgd": "Curriculum & Education Plans",
    "ki\u1EC3m tra \u2013 \u0111\xE1nh gi\xE1 \u2013 tuy\u1EC3n sinh": "Testing, Assessment & Admissions",
    "\u0111\u1ED9i \u2013 ngll": "Youth Team & Extracurricular",
    "h\u1ED9i thi \u2013 k\xEC thi": "Contests & Exams",
    "thi \u0111ua \u2013 khen th\u01B0\u1EDFng": "Emulation & Awards",
    "h\u1ED9i ngh\u1ECB \u2013 l\u1EC5 h\u1ED9i": "Conferences & Festivals",
    "h\xECnh \u1EA3nh": "Images",
    "stem \u2013 ai \u2013 chuy\u1EC3n \u0111\u1ED5i s\u1ED1": "STEM \xB7 AI \xB7 Digital Transformation",
    "t\xE0i ch\xEDnh \u2013 csvc": "Finance & Facilities",
    "ph\xE1p ch\u1EBF \u2013 ti\u1EBFp d\xE2n \u2013 an ninh": "Legal, Public Reception & Security",
    "v\u0103n b\u1EA3n h\u01B0\u1EDBng d\u1EABn": "Guidance documents",
    "t\xECm v\u0103n b\u1EA3n: t\xEAn, s\u1ED1 hi\u1EC7u, t\u1EEB kho\xE1": "Search documents: name, number, keyword",
    "t\xECm v\u0103n b\u1EA3n": "Search documents",
    // ── cài đặt ──
    "lmh | workspace \u2014 c\xE0i \u0111\u1EB7t": "LMH | WorkSpace \u2014 Settings",
    "hi\u1EC3n th\u1ECB card tr\xEAn dashboard": "Show cards on dashboard",
    "d\xF9ng api trong c\xE0i \u0111\u1EB7t": "Use API from Settings",
    "lmh code \u2014 quy\u1EC1n (phi\xEAn trong tab)": "LMH CODE \u2014 Permissions (in-tab session)",
    "prompt tu\u1EF3 ch\u1EC9nh \u2014 lmh code": "Custom prompt \u2014 LMH CODE",
    "t\u1EF1 ch\u1EA1y khi m\u1EDF obsidian v\xE0 m\u1ED7i 2 gi\u1EDD": "Auto-run on Obsidian start and every 2 hours",
    // ── LMH CODE / bộ não ──
    "g\u1EE3i \xFD": "Suggestions",
    "\u0111\xE3 g\u1EE3i \xFD \u2014 s\u1EEDa l\u1EA1i n\u1EBFu c\u1EA7n tr\u01B0\u1EDBc khi g\u1EEDi": "Suggested \u2014 edit before sending if needed",
    "b\u1EA3n \u0111\u1ED3": "Map",
    "xem nh\u1EADt k\xFD l\xE0m vi\u1EC7c \u2192": "View work log \u2192",
    "\u2139\uFE0F c\xE1ch b\u1ED9 n\xE3o tr\u1EA3 l\u1EDDi": "\u2139\uFE0F How the brain answers",
    // ── duyệt đề / soạn bài ──
    "ai ch\u01B0a r\xE0 \u0111\u1EC1 n\xE0y (b\u1EA5m \u{1F50D} r\xE0 so\xE1t)": "AI has not reviewed this exam (click \u{1F50D} Review)",
    "ai kh\xF4ng tr\u1EA3 n\u1ED9i dung": "AI returned no content",
    'ch\u01B0a c\xF3 "danh s\xE1ch \u0111\u1EC1 c\u1EA7n n\u1ED9p"': 'No "required exams list" yet',
    "\u0111\xFAng m\u1EABu: kh\xF4ng c\xF3 l\u1ED7i sai m\u1EABu": "Matches template: no template errors",
    "m\xF4n tin: \u0111\u1EC1 n\xE0y in hay thi tr\xEAn m\xE1y?": "IT: print this exam or take it on computer?",
    "kh\xF4ng t\xECm th\u1EA5y th\u01B0 m\u1EE5c khtn9": "KHTN9 folder not found",
    "kh\xF4ng th\u1EA5y th\u01B0 m\u1EE5c b\xE0i (xem c\xE0i \u0111\u1EB7t)": "Lesson folder not found (see Settings)",
    "ki\u1EBFn th\u1EE9c khtn 9": "KHTN 9 Knowledge",
    "t\xECm b\xE0i h\u1ECDc...": "Search lessons...",
    "ch\u01B0a c\xF3 ghi ch\xE9p phi\xEAn": "No session notes yet"
  };
  const MAU = [
    [/^Trường · NH (\d{4})[–-](\d{4})$/, "School \xB7 AY $1\u2013$2"],
    [/^Đã làm \((\d+)\)$/, "Done ($1)"],
    [/^Đã duyệt \((\d+)\)$/, "Approved ($1)"],
    [/^Đã duyệt$/, "Approved"],
    [/^(\d+)\/(\d+) đã duyệt$/, "$1/$2 approved"],
    [/^(\d+) cuộc · (\d+) tin$/, "$1 chats \xB7 $2 msgs"],
    [/^(\d+) cuộc$/, "$1 chats"],
    [/^(\d+) tin$/, "$1 msgs"],
    [/^(\d+) giờ gần nhất$/, "Last $1 hours"],
    [/^(\d+) nhóm · (\d+) file · (\d+) chưa xếp$/, "$1 groups \xB7 $2 files \xB7 $3 unsorted"],
    [/^(\d+) nhóm · (\d+) file$/, "$1 groups \xB7 $2 files"],
    [/^(\d+) nhóm · (\d+) chưa xếp$/, "$1 groups \xB7 $2 unsorted"],
    [/^(\d+) nhóm$/, "$1 groups"],
    [/^(\d+) văn bản$/, "$1 documents"],
    [/^(\d+) việc lặp$/, "$1 recurring tasks"],
    [/^(\d+) việc$/, "$1 tasks"],
    [/^(\d+) file$/, "$1 files"],
    [/^(\d+) tệp$/, "$1 files"],
    [/^(\d+) lượt$/, "$1 runs"],
    [/^(\d+) tiết$/, "$1 periods"],
    [/^(\d+) chưa xếp$/, "$1 unsorted"],
    [/^Còn (\d+)$/, "$1 left"],
    [/^Xem thêm (\d+) file…?$/, "Show $1 more files\u2026"],
    [/^Hạn (.+)$/, "Due $1"],
    [/^Hạn: (.+)$/, "Due: $1"],
    [/^Mức: (.+)$/, "Level: $1"],
    [/^(\d+) kết quả · mới nhất trước$/, "$1 results \xB7 newest first"],
    [/^Xếp mục: (.+) · (\d+) file$/, "Sort: $1 \xB7 $2 files"],
    [/^Đã tạo (\d+) việc lặp trong TaskNotes$/, "Created $1 recurring tasks in TaskNotes"],
    [/^(\d+) thư mục · (\d+) file$/, "$1 folders \xB7 $2 files"],
    [/^(\d+) thư mục con$/, "$1 subfolders"],
    [/^(\d+) tệp ngay trong thư mục$/, "$1 files in this folder"],
    [/^(\d+) chưa đọc$/, "$1 unread"],
    [/^(\d+) chưa đọc \/ (\d+) văn bản trong kho$/, "$1 unread / $2 documents in store"],
    [/^Kho khớp: (\d+) ↔ (\d+)$/, "Store in sync: $1 \u2194 $2"],
    [/^⚠ Lệch: (\d+) \.md ↔ (\d+) bản gốc$/, "\u26A0 Mismatch: $1 .md \u2194 $2 originals"],
    [/^(\d+) cần xử lý$/, "$1 to process"],
    [/^(\d+) quá hạn$/, "$1 overdue"]
  ];
  const KHOA = {};
  const chuan = (k) => k.toLowerCase().replace(/[\s…:.›→>]+$/u, "").replace(/\s+/g, " ");
  for (const k of Object.keys(LMH_EN)) KHOA[chuan(k)] = LMH_EN[k];
  const dau = (t) => t.replace(/^[^\p{L}\p{N}(\[]+/u, "");
  const dich = (goc) => {
    const m = /^([^\p{L}\p{N}(\[]*)([\s\S]*?)([\s…:.›→>]*)$/u.exec(goc);
    if (!m || !m[2]) return null;
    const [, tien, loi, hau] = m;
    let en = null;
    const khoa = loi.toLowerCase().replace(/\s+/g, " ");
    if (Object.prototype.hasOwnProperty.call(KHOA, khoa)) {
      en = KHOA[khoa];
      const hoa = loi.length > 3 && loi === loi.toUpperCase() && /\p{L}/u.test(loi);
      if (hoa) en = en.toUpperCase();
    } else {
      for (const [re, th] of MAU) if (re.test(loi)) {
        en = loi.replace(re, th);
        break;
      }
    }
    if (en != null && hau) en = en.replace(/[\s…:.]+$/u, "");
    return en == null ? null : tien + en + hau;
  };
  const LK = (e) => {
    if (!e || !e.closest) return "dcc";
    if (e.closest(".ncv-view, .ncv-classify")) return "ncv";
    const m = e.closest(".modal-container");
    if (m && m.querySelector('[class*="ncv-"]') && !m.querySelector('[class*="dcc-"]')) return "ncv";
    return "dcc";
  };
  const ngon = (e) => {
    try {
      return localStorage.getItem("lmh-lang-" + LK(e)) || "en";
    } catch (x) {
      return "en";
    }
  };
  const VI_MAP = {
    "new docs": "V\u0103n b\u1EA3n .md m\u1EDBi",
    "tasks": "Nhi\u1EC7m v\u1EE5",
    "process docs": "X\u1EED l\xFD v\u0103n b\u1EA3n",
    "fetch docs": "L\u1EA5y v\u0103n b\u1EA3n v\u1EC1",
    "zalo digest": "T\u1ED5ng h\u1EE3p Zalo",
    "lesson planner": "So\u1EA1n b\xE0i gi\u1EA3ng",
    "exam review": "Duy\u1EC7t \u0111\u1EC1",
    "search \xB7 ask": "H\u1ECFi \xB7 T\xECm",
    "briefing": "B\u1EA3n tin",
    "search": "T\xECm",
    "ask": "H\u1ECFi",
    "project": "D\u1EF1 \xE1n",
    "folder": "Th\u01B0 m\u1EE5c",
    "suggest": "G\u1EE3i \xFD",
    "copy": "Ch\xE9p",
    "send": "G\u1EEDi",
    "run": "Ch\u1EA1y",
    "quick commands": "L\u1EC7nh nhanh",
    "(project root)": "(th\u01B0 m\u1EE5c g\u1ED1c d\u1EF1 \xE1n)",
    "choose another folder": "Ch\u1ECDn th\u01B0 m\u1EE5c kh\xE1c",
    "(no projects)": "(ch\u01B0a c\xF3 d\u1EF1 \xE1n)",
    "installed": "\u0110\xE3 c\xE0i \u0111\u1EB7t",
    "ready": "S\u1EB5n s\xE0ng",
    "enter a command or request first.": "H\xE3y nh\u1EADp c\xE2u l\u1EC7nh ho\u1EB7c y\xEAu c\u1EA7u tr\u01B0\u1EDBc.",
    "prompt copied to the clipboard.": "\u0110\xE3 ch\xE9p c\xE2u l\u1EC7nh v\xE0o clipboard."
  };
  const dichVi = (goc) => {
    const m = /^([^\p{L}\p{N}(\[]*)([\s\S]*?)([\s…:.›→>]*)$/u.exec(goc);
    if (!m || !m[2]) return null;
    const k = m[2].toLowerCase().replace(/\s+/g, " ");
    if (!Object.prototype.hasOwnProperty.call(VI_MAP, k)) return null;
    let v = VI_MAP[k];
    if (m[2].length > 3 && m[2] === m[2].toUpperCase() && /\p{L}/u.test(m[2])) v = v.toUpperCase();
    return m[1] + v + m[3];
  };
  const VN = /[À-ỹ]/;
  const xuLyNut = (n) => {
    const t = n.nodeValue;
    if (!t || t.length > 200 || !/\p{L}/u.test(t)) return;
    const le = /^(\s*)([\s\S]*?)(\s*)$/.exec(t);
    const vi = ngon(n.parentElement) === "vi";
    const en = vi ? dichVi(le[2]) : dich(le[2]);
    if (en == null || en === le[2]) return;
    n.nodeValue = le[1] + en + le[3];
    const p = n.parentElement;
    if (!vi && p && !p.getAttribute("title") && p.childNodes.length <= 3) {
      p.setAttribute("title", le[2]);
      p.dataset.lmhVi = "1";
    }
  };
  const xuLyThuocTinh = (el) => {
    const ph = el.getAttribute && el.getAttribute("placeholder");
    if (ph) {
      const vi = ngon(el) === "vi";
      const en = vi ? dichVi(ph) : dich(ph);
      if (en && en !== ph) {
        el.setAttribute("placeholder", en);
        if (!vi && !el.getAttribute("title")) el.setAttribute("title", ph);
      }
    }
  };
  const BO_QUA = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, CODE: 1, PRE: 1 };
  const duyet = (goc) => {
    if (!goc) return;
    if (goc.nodeType === 3) {
      xuLyNut(goc);
      return;
    }
    if (goc.nodeType !== 1 || BO_QUA[goc.tagName]) return;
    xuLyThuocTinh(goc);
    const w = document.createTreeWalker(goc, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: (x2) => x2.nodeType === 1 && BO_QUA[x2.tagName] ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    let x;
    while (x = w.nextNode()) {
      if (x.nodeType === 3) xuLyNut(x);
      else xuLyThuocTinh(x);
    }
  };
  const CHUA = ".dcc-dashboard, .dcc-modal, .ncv-view, .ncv-classify, .dcc-term, .dcc-terminal";
  const cuaTa = (n) => {
    const e = n.nodeType === 1 ? n : n.parentElement;
    if (!e || !e.closest) return false;
    if (e.closest(CHUA)) return true;
    if (e.classList && e.classList.contains("modal-container")) return !!e.querySelector('[class*="dcc-"],[class*="ncv-"]');
    return !!e.closest(".modal-container") && !!e.closest(".modal-container").querySelector('[class*="dcc-"],[class*="ncv-"]');
  };
  const hang = /* @__PURE__ */ new Set();
  let hen = 0;
  const chay = () => {
    hen = 0;
    const ds = Array.from(hang);
    hang.clear();
    for (const n of ds) {
      if (n.isConnected) {
        try {
          duyet(n);
        } catch (e) {
        }
      }
    }
  };
  const ob = new MutationObserver((ds) => {
    for (const d of ds) {
      if (d.type === "characterData") {
        if (cuaTa(d.target)) hang.add(d.target);
      } else for (const n of d.addedNodes) if ((n.nodeType === 1 || n.nodeType === 3) && cuaTa(n)) hang.add(n);
    }
    if (hang.size && !hen) hen = setTimeout(chay, 30);
  });
  const khoi = () => {
    if (!document.body) {
      setTimeout(khoi, 200);
      return;
    }
    ob.observe(document.body, { childList: true, subtree: true, characterData: true });
    for (const e of document.querySelectorAll(CHUA)) duyet(e);
  };
  window.__lmhI18n = { ob, dich, them: (o) => {
    for (const k of Object.keys(o)) KHOA[chuan(k)] = o[k];
  } };
  khoi();
})();

// main.ts
var import_obsidian = require("obsidian");
var VIEW_TREE = "ncv-tree-view";
var DEFAULTS = { logFile: "_HOP-NHAT/nhat_ky_hoan_tac.json", readContent: true, thuGonKhoi: [], ghim: [], tasksFolder: "08. NOTES-TASKS/02. TASKS/Tasks", defaultYear: "NH-2026_2027", holdFolder: "19. KHAC - TAM", rootFolder: "", tabChinh: "truong", partyFolder: "" };
var M1 = "1_VB huong dan";
var M2 = "2_VB trien khai";
var M3 = "3_Minh chung - Bao cao";
function norm(s) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "d").replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
function pad(n) {
  return n < 10 ? "0" + n : "" + n;
}
function iso(d) {
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}
function groupNo(name) {
  const m = /^(\d\d)\./.exec(name);
  return m ? m[1] : "";
}
var RULES = [
  ["00", /\bluat\b|nghi dinh|thong tu|\btt\d|\bnd\d|^\d{1,3} \d{4} |chi thi/],
  ["04", /kiem tra noi bo/],
  ["07", /de cuong bao cao|bao cao (thang|quy|tong ket)|\bbc (thang|quy)\b/],
  ["05", /lich cong tac|lich tuan|ke hoach nha truong tuan/],
  ["01", /khai giang|nhiem vu nam hoc|tong ket nam hoc|chi dao nhiem vu/],
  ["13", /thi dua|khen thuong|giao uoc|danh hieu|sang kien/],
  ["14", /hoi nghi|le hoi|su kien|tuan le|ngay moi truong|\bhncbvc\b|\bhtsd/],
  ["12", /hoi thi|san choi|ki thi|ky thi/],
  ["16", /\bstem\b|\bai\b|tri tue nhan tao|nang luc so|chuyen doi so|\bda06\b|de an 06|hoc ba so|vneid|\bcds\b/],
  ["17", /thiet che van hoa|tai chinh|co so vat chat|\bcsvc\b|thiet bi|thu vien|sua chua|mua sam|thu chi/],
  ["18", /phap che|an ninh|bao luc hoc duong|phap luat|tiep cong dan|tiep dan|khieu nai|to cao|tham nhung|pctn|ma tuy|xam hai|duoi nuoc|khung bo/],
  ["03", /chat luong|\bqlcl\b/],
  ["10", /kiem tra danh gia|danh gia dinh ky|tuyen sinh|ma tran|dac ta|\bktdg\b/],
  ["09", /chuong trinh|\bppct\b|ke hoach giao duc|\bkhgd\b|\bhdcm\b|tieng anh|ke hoach day hoc|ke hoach bai day/],
  ["11", /van hoa hoc duong|phat trien van hoa|\bngll\b|ngoai gio|\bgdtc\b|huong nghiep|trai nghiem|\bdoi\b|thieu nien/],
  ["08", /nhan su|can bo|doi ngu|bo nhiem|\bkpi\b|phan cong|danh sach cbgv|cbgvnv|vi tri viec lam|hop dong/],
  ["06", /bao cao to|phieu tong hop|hoat dong thang/],
  ["02", /quy che|quy dinh|noi quy|\bqd\b/]
];
var HIGHER = /\bcv\b|cong van|\bsgd|so gd|bo gd|ubnd|huong dan|\bhd\b|chi thi|thu tuong|\bqd ubnd|\btb\b|thong bao/;
var EVID = /\bbc\b|bien ban|danh sach|bao cao|minh chung|\bbbsh\b|\bnk\b|nhat ky|phieu|tham luan|dang ky/;
var ISSUERS = [
  ["B\u1ED9 GD&\u0110T", /bo gd|bo giao duc/],
  ["S\u1EDF GD&\u0110T", /sgd|so gd|so giao duc/],
  ["UBND", /ubnd|uy ban nhan dan/],
  ["Ph\xF2ng VH-XH", /phong van hoa|pvhxh/],
  ["Tr\u01B0\u1EDDng", /truong th|nha truong/]
];
var PROTECTED = /02\. HO SO NHA TRUONG|phieutonghop|phieu tong hop hoat dong thang/i;
function firstMatch(t) {
  for (const [k, re] of RULES) {
    const m = re.exec(t);
    if (m) return [k, m[0]];
  }
  return null;
}
function suggestFor(file, defYear, peek = "") {
  const t = norm(file.name.replace(/\.[^.]+$/, ""));
  const dir = norm(file.path.substring(0, file.path.lastIndexOf("/")));
  const body = norm(peek);
  let g = "", why = "", conf = "khong";
  const byName = firstMatch(t), byDir = firstMatch(dir), byBody = body ? firstMatch(body) : null;
  if (byName) {
    g = byName[0];
    why = 't\xEAn file: "' + byName[1] + '"';
    conf = "cao";
  } else if (byDir) {
    g = byDir[0];
    why = 'th\u01B0 m\u1EE5c ngu\u1ED3n: "' + byDir[1] + '"';
    conf = "vua";
  } else if (byBody) {
    g = byBody[0];
    why = 'n\u1ED9i dung: "' + byBody[1] + '"';
    conf = "thap";
  }
  const all = t + " " + body.slice(0, 600);
  let issuer = "";
  for (const [n, re] of ISSUERS) if (re.test(all)) {
    issuer = n;
    break;
  }
  const ym = /(20\d\d)\D{1,3}(20\d\d)/.exec(t + " " + dir);
  const year = ym ? "NH-" + ym[1] + "_" + ym[2] : defYear;
  let muc = M2;
  if (EVID.test(t)) muc = M3;
  else if (HIGHER.test(t) || issuer && issuer !== "Tr\u01B0\u1EDDng") muc = M1;
  return { groupNo: g, year, muc, conf, why, issuer };
}
async function ensureFolder(app, path) {
  const p = (0, import_obsidian.normalizePath)(path);
  if (app.vault.getAbstractFileByPath(p)) return;
  const parts = p.split("/");
  let cur = "";
  for (const part of parts) {
    cur = cur ? cur + "/" + part : part;
    if (!app.vault.getAbstractFileByPath(cur)) await app.vault.createFolder(cur);
  }
}
var HOLD_RE = /^\d\d\. KHAC - TAM$/i;
function groupFolders(app, root) {
  return root.children.filter((c) => c instanceof import_obsidian.TFolder && /^\d\d\. /.test(c.name) && !HOLD_RE.test(c.name)).sort((a, b) => a.name.localeCompare(b.name));
}
function countFiles(f) {
  let n = 0;
  for (const c of f.children) {
    if (c instanceof import_obsidian.TFolder) n += countFiles(c);
    else if (c instanceof import_obsidian.TFile && !(c.extension === "md" && c.basename === f.name)) n++;
  }
  return n;
}
function usesYearLayer(g) {
  const kids = g.children.filter((c) => c instanceof import_obsidian.TFolder);
  if (kids.some((k) => /^NH-\d{4}_\d{4}$/.test(k.name))) return true;
  if (kids.some((k) => /^[123]_/.test(k.name))) return false;
  return true;
}
var NewDossierModal = class extends import_obsidian.Modal {
  constructor(app, plugin, presetGroup) {
    super(app);
    __publicField(this, "plugin", plugin);
    __publicField(this, "presetGroup", presetGroup);
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.createEl("h3", { text: "T\u1EA1o h\u1ED3 s\u01A1 c\xF4ng vi\u1EC7c m\u1EDBi" });
    const groups = groupFolders(this.app, this.plugin.root());
    let group = this.presetGroup || (groups[0] ? groups[0].name : "");
    let year = this.plugin.settings.defaultYear;
    let sub = "";
    let withYear = true;
    new import_obsidian.Setting(contentEl).setName("Nh\xF3m c\xF4ng vi\u1EC7c").addDropdown((d) => {
      groups.forEach((g) => d.addOption(g.name, g.name));
      d.setValue(group).onChange((v) => {
        group = v;
      });
    });
    new import_obsidian.Setting(contentEl).setName("N\u0103m h\u1ECDc").setDesc("B\u1ECF tr\u1ED1ng n\u1EBFu nh\xF3m kh\xF4ng chia n\u0103m h\u1ECDc").addText((t) => t.setValue(year).onChange((v) => {
      year = v.trim();
    }));
    new import_obsidian.Setting(contentEl).setName("Th\u01B0 m\u1EE5c con (tu\u1EF3 ch\u1ECDn)").setDesc("V\xED d\u1EE5: De an 06. T\u1EA1o trong c\u1EA3 3 m\u1EE5c 1, 2, 3").addText((t) => t.onChange((v) => {
      sub = v.trim();
    }));
    new import_obsidian.Setting(contentEl).setName("Chia l\u1EDBp n\u0103m h\u1ECDc").addToggle((t) => t.setValue(withYear).onChange((v) => {
      withYear = v;
    }));
    new import_obsidian.Setting(contentEl).addButton((b) => b.setButtonText("T\u1EA1o").setCta().onClick(async () => {
      if (!group) {
        new import_obsidian.Notice("Ch\u01B0a ch\u1ECDn nh\xF3m");
        return;
      }
      const base = group + (withYear && year ? "/" + year : "");
      for (const m of [M1, M2, M3]) await ensureFolder(this.app, this.plugin.rp(base + "/" + m + (sub ? "/" + sub : "")));
      new import_obsidian.Notice("\u0110\xE3 t\u1EA1o: " + base);
      this.close();
      this.plugin.refreshViews();
    }));
  }
  onClose() {
    this.contentEl.empty();
  }
};
async function uniquePath(app, d) {
  const dot = d.lastIndexOf(".");
  const slash = d.lastIndexOf("/");
  const ext = dot > slash ? d.substring(dot) : "";
  const stem = ext ? d.substring(0, dot) : d;
  let k = 2;
  while (app.vault.getAbstractFileByPath(d)) {
    d = stem + " (" + k + ")" + ext;
    k++;
  }
  return d;
}
var CONF_TEXT = { cao: "cao", vua: "v\u1EEBa", thap: "th\u1EA5p", khong: "" };
var ClassifyModal = class extends import_obsidian.Modal {
  constructor(app, plugin, files, copy = false, peekFrom = /* @__PURE__ */ new Map(), fixedGroup = null, remaining = 0, onDone) {
    super(app);
    __publicField(this, "plugin", plugin);
    __publicField(this, "files", files);
    __publicField(this, "copy", copy);
    __publicField(this, "peekFrom", peekFrom);
    __publicField(this, "fixedGroup", fixedGroup);
    __publicField(this, "remaining", remaining);
    __publicField(this, "onDone", onDone);
    __publicField(this, "rows", []);
  }
  async onOpen() {
    this.contentEl.addClass("ncv-classify");
    this.contentEl.setText("\u0110ang ph\xE2n t\xEDch " + this.files.length + " file...");
    const groups = groupFolders(this.app, this.plugin.root());
    for (const f of this.files) {
      let peek = "";
      const pf = this.peekFrom.get(f.path) || f;
      if (this.plugin.settings.readContent && (pf.extension === "md" || pf.extension === "txt") && pf.stat.size < 2e6) {
        try {
          peek = (await this.app.vault.cachedRead(pf)).slice(0, 1500);
        } catch (e) {
        }
      }
      const s = suggestFor(f, this.plugin.settings.defaultYear, peek);
      const fg = this.fixedGroup;
      if (fg) {
        const relDir = (f.parent ? f.parent.path : "").substring(fg.path.length + 1);
        const parts = relDir ? relDir.split("/") : [];
        let year = s.year;
        if (parts.length && /^NH-\d{4}_\d{4}$/.test(parts[0])) year = parts.shift();
        this.rows.push({ f, s, g: fg.name, muc: s.muc, year, skip: false, protectedFile: PROTECTED.test(f.path), sub: parts.join("/") });
        continue;
      }
      const target = groups.find((g) => groupNo(g.name) === s.groupNo);
      this.rows.push({ f, s, g: target ? target.name : "", muc: s.muc, year: s.year, skip: !target || s.conf === "thap", protectedFile: PROTECTED.test(f.path), sub: "" });
    }
    this.renderEdit(groups);
  }
  renderEdit(groups) {
    const { contentEl } = this;
    contentEl.empty();
    const fg = this.fixedGroup;
    contentEl.createEl("h3", { text: fg ? "X\u1EBFp m\u1EE5c: " + (VN_NAMES[groupNo(fg.name)] || fg.name) + " \xB7 " + this.rows.length + " file" : "Ph\xE2n lo\u1EA1i " + this.rows.length + " file" });
    contentEl.createDiv({ cls: "ncv-why", text: (fg ? "Ch\u1ECDn m\u1EE5c 1/2/3 v\xE0 n\u0103m h\u1ECDc; th\u01B0 m\u1EE5c ch\u1EE7 \u0111\u1EC1 con \u0111\u01B0\u1EE3c gi\u1EEF nguy\xEAn." : "Ch\u1ECDn nh\xF3m, m\u1EE5c, n\u0103m h\u1ECDc cho t\u1EEBng file.") + " B\u1EA5m Xem tr\u01B0\u1EDBc. Ch\u01B0a c\xF3 file n\xE0o b\u1ECB chuy\u1EC3n." + (this.remaining ? " C\xF2n " + this.remaining + " file ch\u01B0a x\u1EBFp s\u1EBD l\xE0m \u1EDF l\u01B0\u1EE3t sau." : "") });
    if (fg) {
      new import_obsidian.Setting(contentEl).setName("\u0110\u1EB7t c\xF9ng m\u1ED9t m\u1EE5c cho t\u1EA5t c\u1EA3").addDropdown((d) => {
        d.addOption("", "(gi\u1EEF g\u1EE3i \xFD)");
        [M1, M2, M3].forEach((x) => d.addOption(x, x));
        d.onChange((v) => {
          if (v) {
            this.rows.forEach((r) => {
              r.muc = v;
            });
            this.renderEdit(groups);
          }
        });
      }).addText((t) => t.setPlaceholder("N\u0103m h\u1ECDc cho t\u1EA5t c\u1EA3").onChange((v) => {
        const y = v.trim();
        if (/^NH-\d{4}_\d{4}$/.test(y)) {
          this.rows.forEach((r) => {
            r.year = y;
          });
          this.renderEdit(groups);
        }
      }));
    }
    this.rows.forEach((r) => {
      const box = contentEl.createDiv({ cls: "ncv-row" });
      const top = box.createDiv({ cls: "ncv-line" });
      const cb = top.createEl("input", { type: "checkbox" });
      cb.checked = !r.skip && !r.protectedFile;
      cb.disabled = r.protectedFile;
      cb.onchange = () => {
        r.skip = !cb.checked;
      };
      top.createDiv({ cls: "ncv-fname", text: r.f.path });
      const line = box.createDiv({ cls: "ncv-line" });
      const sel = line.createEl("select");
      sel.createEl("option", { text: "(b\u1ECF qua)", value: "" });
      groups.forEach((x) => sel.createEl("option", { text: x.name, value: x.name }));
      sel.value = r.g;
      sel.onchange = () => {
        r.g = sel.value;
        if (!r.g) {
          r.skip = true;
          cb.checked = false;
        }
      };
      const ms = line.createEl("select");
      [M1, M2, M3].forEach((x) => ms.createEl("option", { text: x, value: x }));
      ms.value = r.muc;
      ms.onchange = () => {
        r.muc = ms.value;
      };
      const yi = line.createEl("input", { type: "text", value: r.year });
      yi.onchange = () => {
        r.year = yi.value.trim();
      };
      if (fg) {
        const si = line.createEl("input", { type: "text", value: r.sub, attr: { placeholder: "th\u01B0 m\u1EE5c ch\u1EE7 \u0111\u1EC1 (tu\u1EF3 ch\u1ECDn)" } });
        si.onchange = () => {
          r.sub = si.value.trim().replace(/^\/+|\/+$/g, "");
        };
      }
      const note = r.protectedFile ? "Kh\xF4ng \u0111\u01B0\u1EE3c chuy\u1EC3n (h\u1ED3 s\u01A1 gi\u1EEF nguy\xEAn)." : r.s.conf === "khong" ? "Kh\xF4ng c\xF3 c\u0103n c\u1EE9, ch\u1ECDn tay." : "C\u0103n c\u1EE9 " + r.s.why + " (\u0111\u1ED9 tin c\u1EADy " + CONF_TEXT[r.s.conf] + ")" + (r.s.issuer ? " \xB7 n\u01A1i ban h\xE0nh: " + r.s.issuer : "");
      box.createDiv({ cls: "ncv-why", text: note });
    });
    new import_obsidian.Setting(contentEl).addButton((b) => b.setButtonText("Xem tr\u01B0\u1EDBc").setCta().onClick(() => this.renderPreview(groups)));
  }
  dest(r) {
    if (!r.g || r.skip || r.protectedFile) return null;
    const gf = this.app.vault.getAbstractFileByPath(this.plugin.rp(r.g));
    const layer = gf instanceof import_obsidian.TFolder && usesYearLayer(gf) && r.year;
    return (0, import_obsidian.normalizePath)(this.plugin.rp(r.g + (layer ? "/" + r.year : "") + "/" + r.muc + (r.sub ? "/" + r.sub : "") + "/" + r.f.name));
  }
  renderPreview(groups) {
    const { contentEl } = this;
    contentEl.empty();
    const todo = this.rows.map((r) => ({ r, d: this.dest(r) })).filter((x) => x.d && x.d !== x.r.f.path);
    contentEl.createEl("h3", { text: "Xem tr\u01B0\u1EDBc: " + (this.copy ? "sao ch\xE9p " : "chuy\u1EC3n ") + todo.length + " file" });
    if (!todo.length) contentEl.createDiv({ cls: "ncv-empty", text: "Kh\xF4ng c\xF3 file n\xE0o \u0111\u01B0\u1EE3c ch\u1ECDn." });
    todo.forEach((x) => {
      const box = contentEl.createDiv({ cls: "ncv-row" });
      box.createDiv({ cls: "ncv-fname", text: "T\u1EEB: " + x.r.f.path });
      box.createDiv({ cls: "ncv-fname", text: "\u0110\u1EBFn: " + x.d });
    });
    contentEl.createDiv({ cls: "ncv-why", text: this.copy ? "Sao ch\xE9p: file g\u1ED1c gi\u1EEF nguy\xEAn ch\u1ED7 c\u0169. B\u1EA3n sao \u0111\u01B0\u1EE3c ghi v\xE0o nh\u1EADt k\xFD." : 'Li\xEAn k\u1EBFt n\u1ED9i b\u1ED9 t\u1EF1 c\u1EADp nh\u1EADt. C\xF3 th\u1EC3 ho\xE0n t\xE1c b\u1EB1ng l\u1EC7nh "Ho\xE0n t\xE1c \u0111\u1EE3t chuy\u1EC3n file".' });
    const s = new import_obsidian.Setting(contentEl);
    s.addButton((b) => b.setButtonText("Quay l\u1EA1i").onClick(() => this.renderEdit(groups)));
    if (todo.length) s.addButton((b) => b.setButtonText(this.copy ? "X\xE1c nh\u1EADn sao ch\xE9p" : "X\xE1c nh\u1EADn chuy\u1EC3n").setCta().onClick(async () => {
      b.setDisabled(true);
      const moves = [];
      for (const x of todo) {
        try {
          const d = await uniquePath(this.app, x.d);
          await ensureFolder(this.app, d.substring(0, d.lastIndexOf("/")));
          const from = x.r.f.path;
          if (this.copy) await this.app.vault.copy(x.r.f, d);
          else await this.app.fileManager.renameFile(x.r.f, d);
          moves.push({ from, to: d });
        } catch (e) {
          new import_obsidian.Notice("L\u1ED7i khi chuy\u1EC3n " + x.r.f.name + ": " + e.message);
        }
      }
      await this.plugin.logBatch(moves, this.copy);
      try {
        if (this.onDone) this.onDone(moves);
      } catch (e) {
        console.error("[nhom-cong-viec] onDone", e);
      }
      new import_obsidian.Notice((this.copy ? "\u0110\xE3 sao ch\xE9p " : "\u0110\xE3 chuy\u1EC3n ") + moves.length + " file. Nh\u1EADt k\xFD: " + this.plugin.logPath());
      this.close();
      this.plugin.refreshViews();
    }));
  }
  onClose() {
    this.contentEl.empty();
  }
};
var UndoModal = class extends import_obsidian.Modal {
  constructor(app, plugin) {
    super(app);
    __publicField(this, "plugin", plugin);
  }
  async onOpen() {
    const { contentEl } = this;
    contentEl.createEl("h3", { text: "Ho\xE0n t\xE1c \u0111\u1EE3t chuy\u1EC3n file" });
    const log = (await this.plugin.readLog()).filter((b) => !b.undone && !b.copy).reverse().slice(0, 15);
    if (!log.length) contentEl.createDiv({ cls: "ncv-empty", text: "Kh\xF4ng c\xF3 \u0111\u1EE3t n\xE0o \u0111\u1EC3 ho\xE0n t\xE1c." });
    log.forEach((b) => {
      new import_obsidian.Setting(contentEl).setName(b.time + " \xB7 " + b.moves.length + " file").setDesc(b.moves.slice(0, 2).map((m) => m.to).join("; ") + (b.moves.length > 2 ? "..." : "")).addButton((x) => x.setButtonText("Ho\xE0n t\xE1c").onClick(async () => {
        const n = await this.plugin.undoBatch(b.id);
        new import_obsidian.Notice("\u0110\xE3 \u0111\u01B0a v\u1EC1 ch\u1ED7 c\u0169 " + n + "/" + b.moves.length + " file");
        this.close();
        this.plugin.refreshViews();
      }));
    });
  }
  onClose() {
    this.contentEl.empty();
  }
};
function rrule(lap, han) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(han);
  if (!lap || !m) return "";
  const ds = "DTSTART:" + m[1] + m[2] + m[3];
  const d = +m[3];
  if (lap === "thang") return ds + ";FREQ=MONTHLY;INTERVAL=1;BYMONTHDAY=" + d;
  if (lap === "quy") return ds + ";FREQ=MONTHLY;INTERVAL=3;BYMONTHDAY=" + d;
  if (lap === "nam") return ds + ";FREQ=YEARLY;INTERVAL=1;BYMONTH=" + +m[2] + ";BYMONTHDAY=" + d;
  return "";
}
function hanKeTiep(rule, xong) {
  const m = /DTSTART:(\d{4})(\d{2})(\d{2})/.exec(rule || "");
  if (!m) return "";
  const buoc = /FREQ=YEARLY/.test(rule) ? 12 : +(/INTERVAL=(\d+)/.exec(rule) || [0, "1"])[1];
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  const homNay = /* @__PURE__ */ new Date();
  homNay.setHours(0, 0, 0, 0);
  for (let i = 0; i < 400; i++) {
    const k = iso(d);
    if (d >= homNay && xong.indexOf(k) < 0) return k;
    d.setMonth(d.getMonth() + buoc);
  }
  return "";
}
var NewTaskModal = class extends import_obsidian.Modal {
  constructor(app, plugin, presetGroup) {
    super(app);
    __publicField(this, "plugin", plugin);
    __publicField(this, "presetGroup", presetGroup);
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.createEl("h3", { text: "Th\xEAm c\xF4ng vi\u1EC7c (l\u01B0u v\xE0o TaskNotes)" });
    const groups = groupFolders(this.app, this.plugin.root());
    let ten = "", nhom = this.presetGroup || "", han = iso(new Date(Date.now() + 7 * 864e5)), lap = "", ghi = "";
    new import_obsidian.Setting(contentEl).setName("T\xEAn vi\u1EC7c").addText((t) => t.onChange((v) => {
      ten = v.trim();
    }));
    new import_obsidian.Setting(contentEl).setName("Nh\xF3m c\xF4ng vi\u1EC7c").addDropdown((d) => {
      d.addOption("", "(ch\u01B0a g\xE1n)");
      groups.forEach((g) => d.addOption(g.name, g.name));
      d.setValue(nhom).onChange((v) => {
        nhom = v;
      });
    });
    new import_obsidian.Setting(contentEl).setName("H\u1EA1n").addText((t) => {
      t.inputEl.type = "date";
      t.setValue(han).onChange((v) => {
        han = v;
      });
    });
    new import_obsidian.Setting(contentEl).setName("L\u1EB7p l\u1EA1i").addDropdown((d) => {
      d.addOption("", "Kh\xF4ng").addOption("thang", "H\u1EB1ng th\xE1ng").addOption("quy", "H\u1EB1ng qu\xFD").addOption("nam", "H\u1EB1ng n\u0103m").setValue("").onChange((v) => {
        lap = v;
      });
    });
    new import_obsidian.Setting(contentEl).setName("Ghi ch\xFA").addTextArea((t) => t.onChange((v) => {
      ghi = v;
    }));
    new import_obsidian.Setting(contentEl).addButton((b) => b.setButtonText("L\u01B0u").setCta().onClick(async () => {
      if (!ten) {
        new import_obsidian.Notice("Nh\u1EADp t\xEAn vi\u1EC7c");
        return;
      }
      await this.plugin.createTask(ten, nhom, han, lap, ghi);
      this.close();
    }));
  }
  onClose() {
    this.contentEl.empty();
  }
};
var SCOPES = [
  { key: "all", label: "T\u1EA5t c\u1EA3", muc: "" },
  { key: "vb1", label: "H\u01B0\u1EDBng d\u1EABn", muc: M1 },
  { key: "vb2", label: "Tri\u1EC3n khai", muc: M2 },
  { key: "vb3", label: "Minh ch\u1EE9ng", muc: M3 }
];
var MUC_LABEL = { [M1]: "H\u01B0\u1EDBng d\u1EABn", [M2]: "Tri\u1EC3n khai", [M3]: "Minh ch\u1EE9ng" };
function searchFiles(plugin, q, scope, group = "", limit = 40) {
  var _a;
  const root = plugin.root().path;
  const prefix = !root || root === "/" ? "" : root + "/";
  const muc = ((_a = SCOPES.find((s) => s.key === scope)) == null ? void 0 : _a.muc) || "";
  const words = norm(q).split(" ").filter(Boolean);
  const out = [];
  for (const f of plugin.app.vault.getFiles()) {
    if (prefix && !f.path.startsWith(prefix)) continue;
    const rel = f.path.substring(prefix.length);
    if (rel.startsWith("_HOP-NHAT") || rel.startsWith(plugin.settings.holdFolder + "/Tr\xF9ng")) continue;
    if (group && !rel.startsWith(group + "/")) continue;
    if (muc && !rel.includes("/" + muc + "/")) continue;
    if (f.extension === "md" && f.basename === rel.split("/").slice(-2)[0]) continue;
    const t = norm(rel);
    if (words.every((w) => t.includes(w))) out.push(f);
  }
  out.sort((a, b) => b.stat.mtime - a.stat.mtime);
  return out.slice(0, limit);
}
var FindModal = class extends import_obsidian.SuggestModal {
  constructor(app, plugin, sc, group = "") {
    var _a;
    super(app);
    __publicField(this, "plugin", plugin);
    __publicField(this, "sc", sc);
    __publicField(this, "group", group);
    const lb = ((_a = SCOPES.find((s) => s.key === sc)) == null ? void 0 : _a.label) || "";
    this.setPlaceholder("G\xF5 t\xEAn, s\u1ED1 hi\u1EC7u ho\u1EB7c t\u1EEB kho\xE1. " + lb + (group ? " \xB7 " + group : ""));
  }
  getSuggestions(q) {
    return searchFiles(this.plugin, q, this.sc, this.group, 50);
  }
  renderSuggestion(f, el) {
    el.createDiv({ text: f.name });
    el.createDiv({ cls: "ncv-why", text: f.parent ? f.parent.path.replace(this.plugin.root().path + "/", "") : "" });
  }
  onChooseSuggestion(f) {
    this.app.workspace.getLeaf(false).openFile(f);
  }
};
var BLOCKS = [
  { label: "A. C\u0103n c\u1EE9, ch\u1EC9 \u0111\u1EA1o", from: 0, to: 2, color: "blue" },
  { label: "B. \u0110i\u1EC1u h\xE0nh", from: 3, to: 7, color: "purple" },
  { label: "C. \u0110\u1ED9i ng\u0169", from: 8, to: 8, color: "orange" },
  { label: "D. Chuy\xEAn m\xF4n", from: 9, to: 10, color: "green" },
  { label: "E. H\u1ECDc sinh, phong tr\xE0o, s\u1EF1 ki\u1EC7n", from: 11, to: 15, color: "pink" },
  { label: "F. Chuy\u1EC3n \u0111\u1ED5i s\u1ED1, CSVC, ph\xE1p ch\u1EBF, ti\u1EBFp d\xE2n", from: 16, to: 18, color: "cyan" }
];
var ViecModal = class extends import_obsidian.Modal {
  constructor(app, ten, ds) {
    super(app);
    __publicField(this, "ten", ten);
    __publicField(this, "ds", ds);
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.addClass("ncv-classify");
    contentEl.createEl("h3", { text: "Vi\u1EC7c \u0111ang m\u1EDF \xB7 " + this.ten });
    const homNay = iso(/* @__PURE__ */ new Date());
    this.ds.forEach((v) => {
      const r = contentEl.createDiv({ cls: "ncv-row ncv-viec-row" + (v.han && v.han < homNay ? " is-qua" : "") });
      r.createDiv({ cls: "ncv-fname", text: v.title });
      r.createDiv({ cls: "ncv-why", text: (v.han ? "H\u1EA1n " + v.han.split("-").reverse().join("/") : "Ch\u01B0a c\xF3 h\u1EA1n") + (v.lap ? " \xB7 vi\u1EC7c l\u1EB7p" : "") });
      r.onclick = () => {
        this.app.workspace.getLeaf("tab").openFile(v.file);
        this.close();
      };
    });
    contentEl.createDiv({ cls: "ncv-why", text: "B\u1EA5m v\xE0o vi\u1EC7c \u0111\u1EC3 m\u1EDF trong TaskNotes. Vi\u1EC7c \u0111\u01B0\u1EE3c g\u1EAFn nh\xF3m qua tr\u01B0\u1EDDng contexts." });
  }
  onClose() {
    this.contentEl.empty();
  }
};
var LichBaoCaoModal = class extends import_obsidian.Modal {
  constructor(app, plugin, nhom) {
    super(app);
    __publicField(this, "plugin", plugin);
    __publicField(this, "nhom", nhom);
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.addClass("ncv-classify");
    contentEl.createEl("h3", { text: "T\u1EA1o l\u1ECBch b\xE1o c\xE1o \u0111\u1ECBnh k\u1EF3" });
    contentEl.createDiv({ cls: "ncv-why", text: "M\u1ED7i d\xF2ng th\xE0nh m\u1ED9t vi\u1EC7c L\u1EB6P trong TaskNotes, g\u1EAFn nh\xF3m 07. Ng\xE0y h\u1EA1n d\u01B0\u1EDBi \u0111\xE2y ch\u1EC9 l\xE0 g\u1EE3i \xFD \u2014 th\u1EA7y s\u1EEDa \u0111\xFAng theo c\xF4ng v\u0103n y\xEAu c\u1EA7u (UBND x\xE3, Ph\xF2ng VH-XH; kh\xF4ng c\xF2n Ph\xF2ng GD&\u0110T)." });
    const nam = (/* @__PURE__ */ new Date()).getFullYear();
    const rows = [
      { chon: true, ten: "B\xE1o c\xE1o th\xE1ng", noi: "UBND x\xE3 / Ph\xF2ng VH-XH", lap: "thang", han: iso(new Date(nam, (/* @__PURE__ */ new Date()).getMonth(), 25)) },
      { chon: true, ten: "B\xE1o c\xE1o qu\xFD", noi: "UBND x\xE3 / Ph\xF2ng VH-XH", lap: "quy", han: nam + "-12-20" },
      { chon: true, ten: "B\xE1o c\xE1o s\u01A1 k\u1EBFt h\u1ECDc k\u1EF3 I", noi: "UBND x\xE3 / S\u1EDF GD&\u0110T", lap: "nam", han: nam + 1 + "-01-15" },
      { chon: true, ten: "B\xE1o c\xE1o t\u1ED5ng k\u1EBFt n\u0103m h\u1ECDc", noi: "UBND x\xE3 / S\u1EDF GD&\u0110T", lap: "nam", han: nam + 1 + "-05-31" }
    ];
    rows.forEach((r) => {
      const box = contentEl.createDiv({ cls: "ncv-row" });
      const l1 = box.createDiv({ cls: "ncv-line" });
      const cb = l1.createEl("input", { type: "checkbox" });
      cb.checked = r.chon;
      cb.onchange = () => {
        r.chon = cb.checked;
      };
      const t = l1.createEl("input", { type: "text", value: r.ten });
      t.onchange = () => {
        r.ten = t.value.trim();
      };
      const noi = l1.createEl("input", { type: "text", value: r.noi });
      noi.onchange = () => {
        r.noi = noi.value.trim();
      };
      const l2 = box.createDiv({ cls: "ncv-line" });
      const sel = l2.createEl("select");
      [["thang", "H\u1EB1ng th\xE1ng"], ["quy", "H\u1EB1ng qu\xFD"], ["nam", "H\u1EB1ng n\u0103m"]].forEach(([v, n]) => sel.createEl("option", { value: v, text: n }));
      sel.value = r.lap;
      sel.onchange = () => {
        r.lap = sel.value;
      };
      const d = l2.createEl("input", { type: "date", value: r.han });
      d.onchange = () => {
        r.han = d.value;
      };
      l2.createSpan({ cls: "ncv-why", text: "H\u1EA1n l\u1EA7n \u0111\u1EA7u" });
    });
    new import_obsidian.Setting(contentEl).addButton((b) => b.setButtonText("T\u1EA1o vi\u1EC7c l\u1EB7p").setCta().onClick(async () => {
      let n = 0;
      for (const r of rows) {
        if (!r.chon || !r.ten || !r.han) continue;
        await this.plugin.createTask(r.ten + (r.noi ? " \u2013 g\u1EEDi " + r.noi : ""), this.nhom, r.han, r.lap, "B\xE1o c\xE1o \u0111\u1ECBnh k\u1EF3, t\u1EA1o t\u1EEB plugin H\u1ED3 s\u01A1 c\xF4ng vi\u1EC7c.");
        n++;
      }
      new import_obsidian.Notice("\u0110\xE3 t\u1EA1o " + n + " vi\u1EC7c l\u1EB7p trong TaskNotes");
      this.close();
      window.setTimeout(() => this.plugin.refreshViews(), 800);
    }));
  }
  onClose() {
    this.contentEl.empty();
  }
};
var VN_NAMES = {
  "00": "C\u0103n c\u1EE9 chung",
  "01": "Nhi\u1EC7m v\u1EE5 n\u0103m h\u1ECDc \u2013 T\u1ED5ng k\u1EBFt",
  "02": "Quy ch\u1EBF \u2013 Quy \u0111\u1ECBnh",
  "03": "\u0110\u1EA3m b\u1EA3o ch\u1EA5t l\u01B0\u1EE3ng",
  "04": "Ki\u1EC3m tra n\u1ED9i b\u1ED9",
  "05": "L\u1ECBch tu\u1EA7n",
  "06": "B\xE1o c\xE1o c\xE1c t\u1ED5",
  "07": "B\xE1o c\xE1o \u0111\u1ECBnh k\u1EF3",
  "08": "\u0110\u1ED9i ng\u0169 \u2013 Nh\xE2n s\u1EF1",
  "09": "Ch\u01B0\u01A1ng tr\xECnh \u2013 KHGD",
  "10": "Ki\u1EC3m tra \u2013 \u0110\xE1nh gi\xE1 \u2013 Tuy\u1EC3n sinh",
  "11": "\u0110\u1ED9i \u2013 NGLL",
  "12": "H\u1ED9i thi \u2013 K\xEC thi",
  "13": "Thi \u0111ua \u2013 Khen th\u01B0\u1EDFng",
  "14": "H\u1ED9i ngh\u1ECB \u2013 L\u1EC5 h\u1ED9i",
  "15": "H\xECnh \u1EA3nh",
  "16": "STEM \u2013 AI \u2013 Chuy\u1EC3n \u0111\u1ED5i s\u1ED1",
  "17": "T\xE0i ch\xEDnh \u2013 CSVC",
  "18": "Ph\xE1p ch\u1EBF \u2013 Ti\u1EBFp d\xE2n \u2013 An ninh"
};
var OWN_STRUCTURE = ["00", "07", "15"];
function countMuc(g) {
  const r = [0, 0, 0];
  const walk = (f) => f.children.forEach((c) => {
    if (!(c instanceof import_obsidian.TFolder)) return;
    const i = [M1, M2, M3].indexOf(c.name);
    if (i >= 0) r[i] += countFiles(c);
    else walk(c);
  });
  walk(g);
  return r;
}
var TreeView = class extends import_obsidian.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    __publicField(this, "plugin", plugin);
    __publicField(this, "expanded", /* @__PURE__ */ new Set());
    __publicField(this, "xemHetMoi", false);
    __publicField(this, "_moTep");
    __publicField(this, "q", "");
    __publicField(this, "sc", "all");
  }
  getViewType() {
    return VIEW_TREE;
  }
  getDisplayText() {
    return "Nh\xF3m c\xF4ng vi\u1EC7c";
  }
  getIcon() {
    return "folder-tree";
  }
  async onOpen() {
    this.render();
    this.registerDomEvent(this.contentEl, "scroll", () => {
      const h = this.contentEl.querySelector(".ncv-hero");
      if (!h) return;
      const y = this.contentEl.scrollTop;
      if (y > 80) h.addClass("is-compact");
      else if (y < 10) h.removeClass("is-compact");
    });
  }
  render() {
    const y = this.contentEl.scrollTop;
    const dangGo = document.activeElement === this.contentEl.querySelector(".ncv-search input");
    try {
      this.draw();
      this.contentEl.scrollTop = y;
      if (dangGo) this.focusSearch();
    } catch (e) {
      const el = this.contentEl;
      el.empty();
      el.createEl("pre", { text: "L\u1ED7i hi\u1EC3n th\u1ECB: " + e.message + "\n" + (e.stack || "") });
      console.error("[nhom-cong-viec]", e);
    }
  }
  btn(parent, icon, tip, fn, label = "", cls = "") {
    const b = parent.createEl("button", { cls: "ncv-ib" + (label ? " ncv-ib-l" : "") + (cls ? " " + cls : ""), attr: { "aria-label": tip } });
    (0, import_obsidian.setIcon)(b.createSpan({ cls: "ncv-ico" }), icon);
    if (label) b.createSpan({ text: label });
    b.onclick = (e) => {
      e.stopPropagation();
      fn(e);
    };
    return b;
  }
  draw() {
    const el = this.contentEl;
    el.empty();
    el.addClass("ncv-view");
    let _ncvTh = "g", _ncvLg = "en";
    try {
      _ncvTh = localStorage.getItem("lmh-theme-ncv") || "g";
      _ncvLg = localStorage.getItem("lmh-lang-ncv") || "en";
    } catch (e) {
    }
    if (_ncvTh === "g") _ncvTh = "hud";
    el.toggleClass("ncv-tg", _ncvTh !== "cu");
    el.toggleClass("ncv-look-hud", _ncvTh === "hud");
    el.toggleClass("ncv-look-glass", _ncvTh === "glass");
    const tabCB = this.plugin.settings.tabChinh === "chibo";
    if (tabCB) {
      this.drawChiBo(el);
      return;
    }
    const root = this.plugin.root();
    const groups = groupFolders(this.app, root);
    const total = groups.reduce((n, g) => n + countFiles(g), 0);
    const holdF = this.app.vault.getAbstractFileByPath(this.plugin.rp(this.plugin.settings.holdFolder));
    const loose = this.plugin.rootLoose();
    const holdN = this.plugin.pendingFiles().length;
    const hero = el.createDiv({ cls: "ncv-hero" });
    const ht = hero.createDiv({ cls: "ncv-hero-top" });
    const tt = ht.createDiv();
    tt.createDiv({ cls: "ncv-hero-title", text: "H\u1ED2 S\u01A0 LMH" });
    tt.createDiv({ cls: "ncv-hero-sub", text: "Tr\u01B0\u1EDDng TH&THCS \u0110akr\xF4ng \xB7 " + this.plugin.settings.defaultYear.replace("NH-", "NH ").replace("_", "\u2013") });
    const ha = ht.createDiv({ cls: "ncv-hero-acts" });
    this.tabIcons(ha);
    this.btn(ha, "external-link", "M\u1EDF th\u01B0 m\u1EE5c g\u1ED1c b\u1EB1ng Windows Explorer", () => this.plugin.openInExplorer(root));
    this.btn(ha, "chevrons-down-up", "Thu g\u1ECDn / m\u1EDF r\u1ED9ng t\u1EA5t c\u1EA3 c\xE1c kh\u1ED1i A\u2013F", async () => {
      const het = BLOCKS.map((b) => b.label.charAt(0));
      const dangGon = (this.plugin.settings.thuGonKhoi || []).length === het.length;
      this.plugin.settings.thuGonKhoi = dangGon ? [] : het;
      await this.plugin.saveSettings();
      this.render();
    });
    this.btn(ha, "languages", "Language / Ng\xF4n ng\u1EEF: " + (_ncvLg === "vi" ? "Ti\u1EBFng Vi\u1EC7t" : "English") + " \u21C4", () => {
      try {
        localStorage.setItem("lmh-lang-ncv", _ncvLg === "vi" ? "en" : "vi");
      } catch (e) {
      }
      this.render();
    });
    this.btn(ha, "palette", "Theme / Giao di\u1EC7n", (ev) => {
      const menu = new import_obsidian.Menu();
      for (const [k, ten] of [["hud", "1 \xB7 HUD neon"], ["glass", "2 \xB7 Aurora glass"], ["cu", "Classic (giao di\u1EC7n c\u0169)"]]) {
        menu.addItem((it) => it.setTitle(ten).setChecked(_ncvTh === k).onClick(() => {
          try {
            localStorage.setItem("lmh-theme-ncv", k);
          } catch (e) {
          }
          this.render();
        }));
      }
      menu.showAtMouseEvent(ev);
    });
    this.btn(ha, "refresh-cw", "L\xE0m m\u1EDBi", () => this.render());
    const st = hero.createDiv({ cls: "ncv-stats" });
    const stat = (n, l, cls = "") => {
      const s = st.createDiv({ cls: "ncv-stat " + cls });
      s.createDiv({ cls: "ncv-stat-n", text: String(n) });
      s.createDiv({ cls: "ncv-stat-l", text: l });
      return s;
    };
    stat(groups.length, "nh\xF3m");
    stat(total, "v\u0103n b\u1EA3n");
    const sh = stat(holdN, "ch\u1EDD ph\xE2n lo\u1EA1i", holdN ? "is-warn" : "");
    if (holdN) {
      sh.addClass("is-click");
      sh.onclick = () => this.plugin.classifyHold();
    }
    const bar = el.createDiv({ cls: "ncv-bar" });
    this.btn(bar, "folder-plus", "T\u1EA1o h\u1ED3 s\u01A1 c\xF4ng vi\u1EC7c m\u1EDBi", () => new NewDossierModal(this.app, this.plugin).open(), "H\u1ED3 s\u01A1 m\u1EDBi");
    this.btn(bar, "sparkles", "Ph\xE2n lo\u1EA1i v\u0103n b\u1EA3n t\u1EA1m (th\u01B0 m\u1EE5c g\u1ED1c, 19. KHAC - TAM)", () => this.plugin.classifyHold(), "Ph\xE2n lo\u1EA1i");
    this.btn(bar, "history", "Ho\xE0n t\xE1c \u0111\u1EE3t chuy\u1EC3n file", () => new UndoModal(this.app, this.plugin).open(), "Ho\xE0n t\xE1c");
    const sb = el.createDiv({ cls: "ncv-search" });
    (0, import_obsidian.setIcon)(sb.createSpan({ cls: "ncv-sicon" }), "search");
    const inp = sb.createEl("input", { type: "search", placeholder: "T\xECm v\u0103n b\u1EA3n: t\xEAn, s\u1ED1 hi\u1EC7u, t\u1EEB kho\xE1...", value: this.q });
    const chips = el.createDiv({ cls: "ncv-chips" });
    SCOPES.forEach((s) => {
      const c = chips.createSpan({ cls: "ncv-chip" + (this.sc === s.key ? " is-on" : ""), text: s.label });
      c.onclick = () => {
        this.sc = s.key;
        this.render();
        this.focusSearch();
      };
    });
    const results = el.createDiv({ cls: "ncv-results" });
    const body = el.createDiv({ cls: "ncv-body" });
    const run = () => {
      this.q = inp.value;
      results.empty();
      const active = this.q.trim() !== "" || this.sc !== "all";
      body.toggleClass("ncv-hidden", active);
      if (!active) return;
      const fs = searchFiles(this.plugin, this.q, this.sc);
      results.createDiv({ cls: "ncv-rhead", text: fs.length ? fs.length + " k\u1EBFt qu\u1EA3 \xB7 m\u1EDBi nh\u1EA5t tr\u01B0\u1EDBc" : "Kh\xF4ng t\xECm th\u1EA5y v\u0103n b\u1EA3n ph\xF9 h\u1EE3p." });
      fs.forEach((f) => this.fileRow(results, f));
    };
    inp.oninput = run;
    run();
    const muc = (ma, nhan, mau, tom, ve) => {
      const gon = (this.plugin.settings.thuGonKhoi || []).indexOf(ma) >= 0;
      const sec = body.createDiv({ cls: "ncv-sec ncv-c-" + mau + (gon ? " is-gon" : "") });
      const hd = sec.createDiv({ cls: "ncv-sec-h ncv-sec-click" });
      (0, import_obsidian.setIcon)(hd.createSpan({ cls: "ncv-sec-chev" }), gon ? "chevron-right" : "chevron-down");
      hd.createSpan({ text: nhan });
      hd.createSpan({ cls: "ncv-sec-sum", text: tom });
      hd.onclick = async () => {
        const ds = (this.plugin.settings.thuGonKhoi || []).filter((x) => x !== ma);
        if (!gon) ds.push(ma);
        this.plugin.settings.thuGonKhoi = ds;
        await this.plugin.saveSettings();
        this.render();
      };
      if (!gon) ve(sec);
    };
    const moi = this.plugin.moiThem(7);
    if (moi.length) muc("MOI", "M\u1EDBi th\xEAm 7 ng\xE0y", "cyan", moi.length + " file", (sec) => {
      const ds = sec.createDiv({ cls: "ncv-moi" });
      moi.slice(0, this.xemHetMoi ? 60 : 6).forEach((f) => this.fileRow(ds, f));
      if (moi.length > 6 && !this.xemHetMoi) {
        const x = ds.createDiv({ cls: "ncv-xemthem", text: "Xem th\xEAm " + (Math.min(moi.length, 60) - 6) + " file\u2026" });
        x.onclick = () => {
          this.xemHetMoi = true;
          this.render();
        };
      }
    });
    const ghim = groups.filter((g) => (this.plugin.settings.ghim || []).indexOf(g.name) >= 0);
    if (ghim.length) muc("GHIM", "\u{1F4CC} Nh\xF3m \u0111\xE3 ghim", "orange", ghim.length + " nh\xF3m", (sec) => ghim.forEach((g) => this.card(sec, g)));
    BLOCKS.forEach((b) => {
      const gs = groups.filter((g) => {
        const n = +groupNo(g.name);
        return n >= b.from && n <= b.to;
      });
      if (!gs.length) return;
      const ma = b.label.charAt(0);
      const gon = (this.plugin.settings.thuGonKhoi || []).indexOf(ma) >= 0;
      const sec = body.createDiv({ cls: "ncv-sec ncv-c-" + b.color + (gon ? " is-gon" : "") });
      const hd = sec.createDiv({ cls: "ncv-sec-h ncv-sec-click" });
      (0, import_obsidian.setIcon)(hd.createSpan({ cls: "ncv-sec-chev" }), gon ? "chevron-right" : "chevron-down");
      hd.createSpan({ text: b.label, attr: { title: b.label } });
      const tong = gs.reduce((t, g) => t + countFiles(g), 0);
      const chua = gs.reduce((t, g) => {
        if (OWN_STRUCTURE.indexOf(groupNo(g.name)) >= 0) return t;
        const m = countMuc(g);
        return t + countFiles(g) - m[0] - m[1] - m[2];
      }, 0);
      const tk = hd.createSpan({ cls: "ncv-sec-sum" });
      tk.createSpan({ text: gs.length + " nh\xF3m \xB7 " + tong + " file" });
      if (chua > 0) tk.createSpan({ cls: "ncv-sec-chua", text: " \xB7 " + chua + " ch\u01B0a x\u1EBFp" });
      hd.onclick = async () => {
        const ds = (this.plugin.settings.thuGonKhoi || []).filter((x) => x !== ma);
        if (!gon) ds.push(ma);
        this.plugin.settings.thuGonKhoi = ds;
        await this.plugin.saveSettings();
        this.render();
      };
      if (!gon) gs.forEach((g) => this.card(sec, g));
    });
    const rest = groups.filter((g) => !BLOCKS.some((b) => {
      const n = +groupNo(g.name);
      return n >= b.from && n <= b.to;
    }));
    if (rest.length) {
      const sec = body.createDiv({ cls: "ncv-sec" });
      sec.createDiv({ cls: "ncv-sec-h", text: "Nh\xF3m kh\xE1c" });
      rest.forEach((g) => this.card(sec, g));
    }
    if (holdF instanceof import_obsidian.TFolder || loose.length) {
      const sec = body.createDiv({ cls: "ncv-sec ncv-c-yellow" });
      sec.createDiv({ cls: "ncv-sec-h", text: "Ch\u1EDD x\u1EED l\xFD" });
      if (loose.length) {
        const c = sec.createDiv({ cls: "ncv-card ncv-hold" });
        const h = c.createDiv({ cls: "ncv-chead" });
        (0, import_obsidian.setIcon)(h.createSpan({ cls: "ncv-no ncv-no-ico" }), "file-plus");
        const tw = h.createDiv({ cls: "ncv-tw" });
        tw.createDiv({ cls: "ncv-title", text: "M\u1EDBi th\u1EA3 v\xE0o th\u01B0 m\u1EE5c g\u1ED1c" });
        tw.createDiv({ cls: "ncv-meta" }).createSpan({ cls: "ncv-mc ncv-mc-plain", text: loose.slice(0, 2).map((f) => f.name).join(" \xB7 ") + (loose.length > 2 ? " \u2026" : "") });
        h.createSpan({ cls: "ncv-count", text: String(loose.length) });
        const a = h.createDiv({ cls: "ncv-acts" });
        this.btn(a, "external-link", "M\u1EDF th\u01B0 m\u1EE5c g\u1ED1c b\u1EB1ng Windows Explorer", () => this.plugin.openInExplorer(root));
        this.btn(a, "sparkles", "Ph\xE2n lo\u1EA1i", () => this.plugin.classifyHold());
      }
    }
    if (holdF instanceof import_obsidian.TFolder) {
      const sec = body.querySelector(".ncv-sec.ncv-c-yellow");
      const c = sec.createDiv({ cls: "ncv-card ncv-hold" });
      const h = c.createDiv({ cls: "ncv-chead" });
      (0, import_obsidian.setIcon)(h.createSpan({ cls: "ncv-no ncv-no-ico" }), "inbox");
      h.createSpan({ cls: "ncv-title", text: "V\u0103n b\u1EA3n t\u1EA1m", attr: { "aria-label": holdF.name } }).onclick = () => this.plugin.reveal(holdF);
      const hn = this.plugin.pendingFiles().length - loose.length;
      h.createSpan({ cls: "ncv-count", text: String(hn) });
      const a = h.createDiv({ cls: "ncv-acts" });
      this.btn(a, "external-link", "M\u1EDF b\u1EB1ng Windows Explorer", () => this.plugin.openInExplorer(holdF));
      if (hn) this.btn(a, "sparkles", "Ph\xE2n lo\u1EA1i", () => this.plugin.classifyHold());
    }
  }
  /** 🏫 · 🚩 Hai nút BIỂU TƯỢNG đổi nhóm hồ sơ, đứng ĐẦU hàng nút bên phải của đầu khung (23/11/2026 tối — thay thanh tab to).
   *  Cùng kiểu với các nút cạnh bên; nút đang chọn sáng cam dịu (`is-tab-on`). Rê chuột hiện tên. Nhớ lựa chọn ở `settings.tabChinh`. */
  tabIcons(parent) {
    const dang = this.plugin.settings.tabChinh === "chibo" ? "chibo" : "truong";
    const nhom = parent.createDiv({ cls: "ncv-tabico" });
    for (const [k, ico, ten] of [["truong", "school", "H\u1ED3 s\u01A1 nh\xE0 tr\u01B0\u1EDDng"], ["chibo", "flag", "H\u1ED3 s\u01A1 chi b\u1ED9"]]) {
      this.btn(nhom, ico, ten, async () => {
        if (k === dang) return;
        this.plugin.settings.tabChinh = k;
        this.q = "";
        await this.plugin.saveSettings();
        this.contentEl.scrollTop = 0;
        this.render();
      }, "", "ncv-tab-b" + (k === dang ? " is-tab-on" : ""));
    }
  }
  /** 🚩 Tab CHI BỘ (23/11/2026): hồ sơ trong `03. PARTY CELL`. Thư mục này KHÔNG theo khung nhóm 00–18 / mục 1-2-3 ⇒ mỗi thư mục con
   *  là một thẻ (bấm mở: thư mục con bên trong + bảng tệp kiểu Windows), tệp ở thư mục gốc chi bộ có thẻ riêng. Chỉ đọc, không chuyển tệp. */
  drawChiBo(el) {
    const pr = this.plugin.partyRoot();
    const hero = el.createDiv({ cls: "ncv-hero" });
    const ht = hero.createDiv({ cls: "ncv-hero-top" });
    const tt = ht.createDiv();
    tt.createDiv({ cls: "ncv-hero-title", text: "H\u1ED2 S\u01A0 LMH" });
    tt.createDiv({ cls: "ncv-hero-sub", text: "Chi b\u1ED9 Tr\u01B0\u1EDDng TH&THCS \u0110akr\xF4ng" + (pr ? " \xB7 " + pr.name : "") });
    const ha = ht.createDiv({ cls: "ncv-hero-acts" });
    this.tabIcons(ha);
    if (pr) this.btn(ha, "external-link", "M\u1EDF th\u01B0 m\u1EE5c chi b\u1ED9 b\u1EB1ng Windows Explorer", () => this.plugin.openInExplorer(pr));
    let lg = "en";
    try {
      lg = localStorage.getItem("lmh-lang-ncv") || "en";
    } catch (e) {
    }
    this.btn(ha, "languages", "Language / Ng\xF4n ng\u1EEF: " + (lg === "vi" ? "Ti\u1EBFng Vi\u1EC7t" : "English") + " \u21C4", () => {
      try {
        localStorage.setItem("lmh-lang-ncv", lg === "vi" ? "en" : "vi");
      } catch (e) {
      }
      this.render();
    });
    this.btn(ha, "refresh-cw", "L\xE0m m\u1EDBi", () => this.render());
    if (!pr) {
      el.createDiv({ cls: "ncv-why", text: "Kh\xF4ng th\u1EA5y th\u01B0 m\u1EE5c 03. PARTY CELL. \u0110\u1EB7t \u0111\u01B0\u1EDDng d\u1EABn trong C\xE0i \u0111\u1EB7t c\u1EE7a plugin (Th\u01B0 m\u1EE5c h\u1ED3 s\u01A1 chi b\u1ED9)." });
      return;
    }
    const dirs = pr.children.filter((x) => x instanceof import_obsidian.TFolder).sort((a2, b) => a2.name.localeCompare(b.name, "vi", { numeric: true }));
    const goc = pr.children.filter((x) => x instanceof import_obsidian.TFile);
    const tatCa = [];
    const gom = (f) => {
      for (const c of f.children) {
        if (c instanceof import_obsidian.TFolder) gom(c);
        else if (c instanceof import_obsidian.TFile) tatCa.push(c);
      }
    };
    gom(pr);
    const han7 = Date.now() - 7 * 864e5;
    const moi = tatCa.filter((f) => f.stat && Math.max(f.stat.ctime, f.stat.mtime) >= han7).sort((a2, b) => b.stat.mtime - a2.stat.mtime);
    const st = hero.createDiv({ cls: "ncv-stats" });
    const stat = (n, l) => {
      const s = st.createDiv({ cls: "ncv-stat" });
      s.createDiv({ cls: "ncv-stat-n", text: String(n) });
      s.createDiv({ cls: "ncv-stat-l", text: l });
    };
    stat(dirs.length, "th\u01B0 m\u1EE5c");
    stat(tatCa.length, "v\u0103n b\u1EA3n");
    stat(moi.length, "m\u1EDBi 7 ng\xE0y");
    const sb = el.createDiv({ cls: "ncv-search" });
    (0, import_obsidian.setIcon)(sb.createSpan({ cls: "ncv-sicon" }), "search");
    const inp = sb.createEl("input", { type: "search", placeholder: "T\xECm v\u0103n b\u1EA3n chi b\u1ED9: t\xEAn, s\u1ED1 hi\u1EC7u, t\u1EEB kho\xE1...", value: this.q });
    const results = el.createDiv({ cls: "ncv-results" });
    const body = el.createDiv({ cls: "ncv-body" });
    const rel = (f) => (f.parent ? f.parent.path : "").replace(pr.path + "/", "").replace(pr.path, "");
    const run = () => {
      this.q = inp.value;
      results.empty();
      const q = norm(this.q);
      body.toggleClass("ncv-hidden", !!q);
      if (!q) return;
      const tu = q.split(" ").filter(Boolean);
      const fs = tatCa.filter((f) => {
        const n = norm(f.basename + " " + rel(f));
        return tu.every((t) => n.includes(t));
      }).sort((a2, b) => b.stat.mtime - a2.stat.mtime).slice(0, 80);
      results.createDiv({ cls: "ncv-rhead", text: fs.length ? fs.length + " k\u1EBFt qu\u1EA3 \xB7 m\u1EDBi nh\u1EA5t tr\u01B0\u1EDBc" : "Kh\xF4ng t\xECm th\u1EA5y v\u0103n b\u1EA3n ph\xF9 h\u1EE3p." });
      fs.forEach((f) => this.fileRow(results, f, pr));
    };
    inp.oninput = run;
    run();
    const muc = (ma, nhan, mau, tom, ve) => {
      const gon = (this.plugin.settings.thuGonKhoi || []).indexOf(ma) >= 0;
      const sec = body.createDiv({ cls: "ncv-sec ncv-c-" + mau + (gon ? " is-gon" : "") });
      const hd = sec.createDiv({ cls: "ncv-sec-h ncv-sec-click" });
      (0, import_obsidian.setIcon)(hd.createSpan({ cls: "ncv-sec-chev" }), gon ? "chevron-right" : "chevron-down");
      hd.createSpan({ text: nhan });
      hd.createSpan({ cls: "ncv-sec-sum", text: tom });
      hd.onclick = async () => {
        const ds = (this.plugin.settings.thuGonKhoi || []).filter((x) => x !== ma);
        if (!gon) ds.push(ma);
        this.plugin.settings.thuGonKhoi = ds;
        await this.plugin.saveSettings();
        this.render();
      };
      if (!gon) ve(sec);
    };
    if (moi.length) muc("CB-MOI", "M\u1EDBi th\xEAm 7 ng\xE0y", "cyan", moi.length + " file", (sec) => {
      const ds = sec.createDiv({ cls: "ncv-moi" });
      moi.slice(0, this.xemHetMoi ? 60 : 6).forEach((f) => this.fileRow(ds, f, pr));
      if (moi.length > 6 && !this.xemHetMoi) {
        const x = ds.createDiv({ cls: "ncv-xemthem", text: "Xem th\xEAm " + (Math.min(moi.length, 60) - 6) + " file\u2026" });
        x.onclick = () => {
          this.xemHetMoi = true;
          this.render();
        };
      }
    });
    muc("CB-HS", "H\u1ED3 s\u01A1 chi b\u1ED9", "orange", dirs.length + " th\u01B0 m\u1EE5c \xB7 " + tatCa.length + " file", (sec) => {
      dirs.forEach((g, i) => this.cardCB(sec, g, String(i + 1).padStart(2, "0")));
      if (goc.length) this.cardCB(sec, pr, "", "T\u1EC7p \u1EDF th\u01B0 m\u1EE5c g\u1ED1c chi b\u1ED9", true);
    });
  }
  /** Thẻ một thư mục hồ sơ chi bộ. `chiTep` = chỉ bảng tệp trực tiếp (thẻ "thư mục gốc"). */
  cardCB(parent, g, so, ten, chiTep = false) {
    const key = "cb:" + g.path + (chiTep ? "#goc" : "");
    const n = chiTep ? g.children.filter((x) => x instanceof import_obsidian.TFile).length : countFiles(g);
    const open = this.expanded.has(key);
    const c = parent.createDiv({ cls: "ncv-card" + (n === 0 ? " is-empty" : "") + (open ? " is-open" : "") });
    const h = c.createDiv({ cls: "ncv-chead" });
    const toggle = () => {
      if (this.expanded.has(key)) this.expanded.delete(key);
      else this.expanded.add(key);
      this.render();
    };
    if (so) h.createSpan({ cls: "ncv-no", text: so });
    else (0, import_obsidian.setIcon)(h.createSpan({ cls: "ncv-no ncv-no-ico" }), "files");
    const tw = h.createDiv({ cls: "ncv-tw" });
    tw.createDiv({ cls: "ncv-title", text: ten || g.name.replace(/^\d\d\.\s*/, "") }).onclick = toggle;
    const subs = chiTep ? [] : g.children.filter((x) => x instanceof import_obsidian.TFolder);
    const trucTiep = g.children.filter((x) => x instanceof import_obsidian.TFile).length;
    const meta = tw.createDiv({ cls: "ncv-meta" });
    if (subs.length) meta.createSpan({ cls: "ncv-mc ncv-mc-plain", text: subs.length + " th\u01B0 m\u1EE5c con" });
    if (!chiTep && trucTiep) meta.createSpan({ cls: "ncv-mc ncv-mc-plain", text: trucTiep + " t\u1EC7p ngay trong th\u01B0 m\u1EE5c" });
    h.createSpan({ cls: "ncv-count", text: String(n) });
    const a = h.createDiv({ cls: "ncv-acts" });
    this.btn(a, "external-link", "M\u1EDF b\u1EB1ng Windows Explorer", () => this.plugin.openInExplorer(g), "", "ncv-ib-main");
    this.btn(a, "folder-search", "Hi\u1EC7n trong c\xE2y th\u01B0 m\u1EE5c Obsidian", () => this.plugin.reveal(g));
    this.btn(a, open ? "chevron-up" : "chevron-down", open ? "Thu g\u1ECDn" : "Xem t\u1EC7p v\xE0 th\u01B0 m\u1EE5c con", toggle);
    if (!open) return;
    const sub = c.createDiv({ cls: "ncv-sub" });
    if (trucTiep) this.veTep(sub.createDiv({ cls: "ncv-tepds ncv-tepds-goc" }), g);
    subs.sort((a2, b) => a2.name.localeCompare(b.name, "vi", { numeric: true })).forEach((s) => this.subRow(sub, s, 0));
    if (!trucTiep && !subs.length) sub.createDiv({ cls: "ncv-why", text: "Th\u01B0 m\u1EE5c tr\u1ED1ng." });
  }
  focusSearch() {
    setTimeout(() => {
      var _a;
      return (_a = this.contentEl.querySelector(".ncv-search input")) == null ? void 0 : _a.focus();
    }, 0);
  }
  fileRow(parent, f, goc = null) {
    const r = parent.createDiv({ cls: "ncv-file" });
    (0, import_obsidian.setIcon)(r.createSpan({ cls: "ncv-fico" }), /^(pdf)$/.test(f.extension) ? "file-text" : /^(docx?|odt)$/.test(f.extension) ? "file-type" : /^(xlsx?|csv)$/.test(f.extension) ? "sheet" : /^(png|jpe?g|gif|webp)$/.test(f.extension) ? "image" : "file");
    const m = r.createDiv({ cls: "ncv-fmain" });
    m.createDiv({ cls: "ncv-fn", text: f.name }).onclick = () => this.app.workspace.getLeaf(false).openFile(f);
    const rel = (f.parent ? f.parent.path : "").replace((goc || this.plugin.root()).path + "/", "");
    m.createDiv({ cls: "ncv-fpath", text: rel });
    const a = r.createDiv({ cls: "ncv-acts" });
    this.btn(a, "folder-open", "Hi\u1EC7n trong c\xE2y th\u01B0 m\u1EE5c Obsidian", () => {
      if (f.parent) this.plugin.reveal(f.parent);
    });
    this.btn(a, "external-link", "Hi\u1EC7n file trong Windows Explorer", () => this.plugin.openInExplorer(f));
  }
  card(parent, g) {
    const n = countFiles(g);
    const open = this.expanded.has(g.path);
    const c = parent.createDiv({ cls: "ncv-card" + (n === 0 ? " is-empty" : "") + (open ? " is-open" : "") });
    const h = c.createDiv({ cls: "ncv-chead" });
    const toggle = () => {
      if (this.expanded.has(g.path)) this.expanded.delete(g.path);
      else this.expanded.add(g.path);
      this.render();
    };
    const no = groupNo(g.name);
    h.createSpan({ cls: "ncv-no", text: no });
    const tw = h.createDiv({ cls: "ncv-tw" });
    tw.createDiv({ cls: "ncv-title", text: VN_NAMES[no] || g.name.replace(/^\d\d\.\s*/, "") }).onclick = toggle;
    const mc = countMuc(g);
    const meta = tw.createDiv({ cls: "ncv-meta" });
    [["HD", "h", "V\u0103n b\u1EA3n h\u01B0\u1EDBng d\u1EABn"], ["TK", "t", "V\u0103n b\u1EA3n tri\u1EC3n khai"], ["MC", "m", "Minh ch\u1EE9ng, b\xE1o c\xE1o"]].forEach(([k, c2, tip], i) => {
      if (!mc[i]) return;
      const s = meta.createSpan({ cls: "ncv-mc ncv-tag-" + c2, text: k + " " + mc[i], attr: { "aria-label": tip + " \u2013 b\u1EA5m \u0111\u1EC3 t\xECm" } });
      s.onclick = (e) => {
        e.stopPropagation();
        new FindModal(this.app, this.plugin, "vb" + (i + 1), g.name).open();
      };
    });
    const own = OWN_STRUCTURE.indexOf(no) >= 0;
    const unsorted = own ? 0 : n - mc[0] - mc[1] - mc[2];
    if (unsorted > 0) {
      const u = meta.createSpan({ cls: "ncv-mc ncv-unsorted", text: unsorted + " ch\u01B0a x\u1EBFp", attr: { "aria-label": "File n\u1EB1m ngo\xE0i m\u1EE5c 1/2/3 \u2013 b\u1EA5m \u0111\u1EC3 x\u1EBFp m\u1EE5c" } });
      u.onclick = (e) => {
        e.stopPropagation();
        this.plugin.sortGroup(g);
      };
    }
    const viec = this.plugin.viecCuaNhom(g.name);
    if (viec.length) {
      const gan = viec[0];
      const homNay = iso(/* @__PURE__ */ new Date());
      const v = meta.createSpan({
        cls: "ncv-mc ncv-viec" + (gan.han && gan.han < homNay ? " is-qua" : ""),
        text: viec.length + " vi\u1EC7c" + (gan.han ? " \xB7 " + gan.han.slice(8, 10) + "/" + gan.han.slice(5, 7) : ""),
        attr: { "aria-label": "Vi\u1EC7c \u0111ang m\u1EDF trong TaskNotes \u2013 g\u1EA7n nh\u1EA5t: " + gan.title }
      });
      v.onclick = (e) => {
        e.stopPropagation();
        new ViecModal(this.app, VN_NAMES[no] || g.name, viec).open();
      };
    }
    if ((this.plugin.settings.ghim || []).indexOf(g.name) >= 0) c.addClass("is-ghim");
    h.createSpan({ cls: "ncv-count", text: String(n) });
    const a = h.createDiv({ cls: "ncv-acts" });
    this.btn(a, "external-link", "M\u1EDF b\u1EB1ng Windows Explorer", () => this.plugin.openInExplorer(g), "", "ncv-ib-main");
    this.btn(a, "more-horizontal", "Thao t\xE1c kh\xE1c", () => {
    }).onclick = (e) => {
      e.stopPropagation();
      const m = new import_obsidian.Menu();
      m.addItem((i) => i.setTitle("Hi\u1EC7n trong c\xE2y th\u01B0 m\u1EE5c Obsidian").setIcon("folder-open").onClick(() => this.plugin.reveal(g)));
      m.addItem((i) => i.setTitle("T\xECm v\u0103n b\u1EA3n h\u01B0\u1EDBng d\u1EABn").setIcon("book-open").onClick(() => new FindModal(this.app, this.plugin, "vb1", g.name).open()));
      m.addItem((i) => i.setTitle("T\xECm m\u1ECDi v\u0103n b\u1EA3n trong nh\xF3m").setIcon("search").onClick(() => new FindModal(this.app, this.plugin, "all", g.name).open()));
      const idx = this.app.vault.getAbstractFileByPath((0, import_obsidian.normalizePath)(g.path + "/" + g.name + ".md"));
      if (idx instanceof import_obsidian.TFile) m.addItem((i) => i.setTitle("M\u1EDF file ch\u1EC9 d\u1EABn").setIcon("file-text").onClick(() => this.app.workspace.getLeaf(false).openFile(idx)));
      const daGhim = (this.plugin.settings.ghim || []).indexOf(g.name) >= 0;
      m.addItem((i) => i.setTitle(daGhim ? "B\u1ECF ghim" : "Ghim l\xEAn \u0111\u1EA7u").setIcon("pin").onClick(() => this.plugin.doiGhim(g.name)));
      if (no === "07") m.addItem((i) => i.setTitle("T\u1EA1o l\u1ECBch b\xE1o c\xE1o \u0111\u1ECBnh k\u1EF3 (TaskNotes)").setIcon("calendar-clock").onClick(() => new LichBaoCaoModal(this.app, this.plugin, g.name).open()));
      m.addSeparator();
      if (OWN_STRUCTURE.indexOf(groupNo(g.name)) < 0) m.addItem((i) => i.setTitle("X\u1EBFp m\u1EE5c 1/2/3 cho file ch\u01B0a x\u1EBFp").setIcon("list-checks").onClick(() => this.plugin.sortGroup(g)));
      m.addItem((i) => i.setTitle("T\u1EA1o h\u1ED3 s\u01A1 trong nh\xF3m").setIcon("folder-plus").onClick(() => new NewDossierModal(this.app, this.plugin, g.name).open()));
      m.showAtMouseEvent(e);
    };
    this.btn(a, open ? "chevron-up" : "chevron-down", open ? "Thu g\u1ECDn" : "Xem th\u01B0 m\u1EE5c con", toggle);
    if (open) {
      const sub = c.createDiv({ cls: "ncv-sub" });
      const subs = g.children.filter((x) => x instanceof import_obsidian.TFolder).sort((a2, b) => a2.name.localeCompare(b.name));
      subs.forEach((s) => this.subRow(sub, s, 0));
      if (!subs.length) sub.createDiv({ cls: "ncv-why", text: "Ch\u01B0a c\xF3 th\u01B0 m\u1EE5c con." });
    }
  }
  subRow(parent, f, d) {
    const subs = f.children.filter((x) => x instanceof import_obsidian.TFolder).sort((a2, b) => a2.name.localeCompare(b.name));
    const r = parent.createDiv({ cls: "ncv-srow" });
    r.style.paddingLeft = d * 14 + "px";
    const tag = MUC_LABEL[f.name];
    const moTep = this._moTep || (this._moTep = /* @__PURE__ */ new Set());
    const ico = r.createSpan({ cls: "ncv-sico" });
    const ten = r.createSpan({ cls: "ncv-sname" + (tag ? " ncv-muc" : ""), text: f.name, attr: { "aria-label": "B\u1EA5m \u0111\u1EC3 xem c\xE1c t\u1EC7p trong th\u01B0 m\u1EE5c" } });
    if (tag) r.createSpan({ cls: "ncv-tag ncv-tag-" + tag.charAt(0).toLowerCase(), text: tag });
    r.createSpan({ cls: "ncv-count", text: String(countFiles(f)) });
    const a = r.createDiv({ cls: "ncv-acts" });
    const ds = parent.createDiv({ cls: "ncv-tepds" });
    ds.style.marginLeft = d * 14 + 20 + "px";
    const ve = () => {
      const mo = moTep.has(f.path);
      r.toggleClass("is-mo-tep", mo);
      (0, import_obsidian.setIcon)(ico, mo ? "folder-open" : tag ? "folder-check" : "folder");
      ds.empty();
      if (mo) this.veTep(ds, f);
    };
    ten.onclick = () => {
      if (moTep.has(f.path)) moTep.delete(f.path);
      else moTep.add(f.path);
      ve();
    };
    ve();
    this.btn(a, "folder-search", "Hi\u1EC7n trong c\xE2y th\u01B0 m\u1EE5c Obsidian", () => this.plugin.reveal(f));
    if (tag === "H\u01B0\u1EDBng d\u1EABn") {
      const g = f.path.replace(this.plugin.root().path + "/", "").split("/")[0];
      this.btn(a, "book-open", "T\xECm trong m\u1EE5c n\xE0y", () => new FindModal(this.app, this.plugin, "vb1", g).open());
    }
    this.btn(a, "external-link", "M\u1EDF b\u1EB1ng Windows Explorer", () => this.plugin.openInExplorer(f));
    if (d < 2) subs.forEach((s) => this.subRow(parent, s, d + 1));
  }
  /** 📄 Bảng tệp kiểu Windows Explorer cho MỘT thư mục (chỉ tệp nằm trực tiếp trong đó): Tên · Loại · Ngày sửa · Cỡ.
   *  Bấm = mở (Obsidian đọc được thì mở trong Obsidian, không thì mở bằng ứng dụng mặc định của Windows);
   *  Ctrl+bấm = mở tab mới; chuột phải = menu. Bỏ note chỉ dẫn trùng tên thư mục (như `countFiles`). */
  veTep(el, f) {
    const tep = f.children.filter((x) => x instanceof import_obsidian.TFile && !(x.extension === "md" && x.basename === f.name)).sort((a2, b) => a2.name.localeCompare(b.name, "vi", { numeric: true }));
    if (!tep.length) {
      el.createDiv({ cls: "ncv-why", text: "Th\u01B0 m\u1EE5c tr\u1ED1ng." });
      return;
    }
    const p2 = (n) => String(n).padStart(2, "0");
    const ngay = (ms) => {
      const x = new Date(ms);
      return `${p2(x.getDate())}/${p2(x.getMonth() + 1)}/${x.getFullYear()} ${p2(x.getHours())}:${p2(x.getMinutes())}`;
    };
    const co = (b) => b < 1024 ? b + " B" : b < 1048576 ? Math.round(b / 1024) + " KB" : (b / 1048576).toFixed(1) + " MB";
    const ICO = {
      md: "file-text",
      pdf: "file-text",
      doc: "file-type",
      docx: "file-type",
      xls: "file-spreadsheet",
      xlsx: "file-spreadsheet",
      csv: "file-spreadsheet",
      ppt: "presentation",
      pptx: "presentation",
      png: "file-image",
      jpg: "file-image",
      jpeg: "file-image",
      gif: "file-image",
      webp: "file-image",
      zip: "file-archive",
      rar: "file-archive",
      "7z": "file-archive",
      mp4: "file-video",
      mp3: "file-audio",
      html: "file-code"
    };
    const head = el.createDiv({ cls: "ncv-tep ncv-tep-head" });
    head.createSpan({ cls: "ncv-tep-ten", text: "T\xEAn" });
    head.createSpan({ cls: "ncv-tep-loai", text: "Lo\u1EA1i" });
    head.createSpan({ cls: "ncv-tep-ngay", text: "Ng\xE0y s\u1EEDa" });
    head.createSpan({ cls: "ncv-tep-co", text: "C\u1EE1" });
    for (const t of tep) {
      const row = el.createDiv({ cls: "ncv-tep", attr: { "aria-label": t.path } });
      const ten = row.createSpan({ cls: "ncv-tep-ten" });
      (0, import_obsidian.setIcon)(ten.createSpan({ cls: "ncv-tep-ico" }), ICO[t.extension.toLowerCase()] || "file");
      ten.createSpan({ text: t.extension === "md" ? t.basename : t.name });
      row.createSpan({ cls: "ncv-tep-loai ncv-tep-ext-" + t.extension.toLowerCase(), text: t.extension.toUpperCase() });
      row.createSpan({ cls: "ncv-tep-ngay", text: t.stat ? ngay(t.stat.mtime) : "" });
      row.createSpan({ cls: "ncv-tep-co", text: t.stat ? co(t.stat.size) : "" });
      row.onclick = (e) => this.moTep(t, e.ctrlKey || e.metaKey);
      row.oncontextmenu = (e) => {
        e.preventDefault();
        const m = new import_obsidian.Menu();
        m.addItem((i) => i.setTitle("M\u1EDF trong Obsidian").setIcon("file").onClick(() => this.app.workspace.getLeaf(false).openFile(t)));
        m.addItem((i) => i.setTitle("M\u1EDF \u1EDF tab m\u1EDBi").setIcon("file-plus").onClick(() => this.app.workspace.getLeaf("tab").openFile(t)));
        m.addItem((i) => i.setTitle("M\u1EDF b\u1EB1ng \u1EE9ng d\u1EE5ng m\u1EB7c \u0111\u1ECBnh").setIcon("app-window").onClick(() => this.moNgoai(t)));
        m.addItem((i) => i.setTitle("Hi\u1EC7n file trong Windows Explorer").setIcon("external-link").onClick(() => this.plugin.openInExplorer(t)));
        m.addItem((i) => i.setTitle("Hi\u1EC7n trong c\xE2y th\u01B0 m\u1EE5c Obsidian").setIcon("folder-search").onClick(() => this.plugin.reveal(t)));
        m.addSeparator();
        m.addItem((i) => i.setTitle("Ph\xE2n lo\u1EA1i v\xE0o nh\xF3m c\xF4ng vi\u1EC7c").setIcon("folder-tree").onClick(() => new ClassifyModal(this.app, this.plugin, [t]).open()));
        m.showAtMouseEvent(e);
      };
    }
  }
  /** Mở một tệp: Obsidian có trình xem cho đuôi này (md, pdf, ảnh, docx nhờ plugin Docxer…) thì mở trong Obsidian, không thì ứng dụng mặc định. */
  moTep(t, tabMoi) {
    const vr = this.app.viewRegistry;
    const coXem = vr && typeof vr.isExtensionRegistered === "function" ? vr.isExtensionRegistered(t.extension) : ["md", "pdf", "png", "jpg", "jpeg", "gif", "webp", "svg", "canvas"].indexOf(t.extension) >= 0;
    if (coXem) this.app.workspace.getLeaf(tabMoi ? "tab" : false).openFile(t);
    else this.moNgoai(t);
  }
  moNgoai(t) {
    const ad = this.app.vault.adapter;
    const full = (ad.getFullPath ? ad.getFullPath(t.path) : ad.basePath + "/" + t.path).replace(/\//g, "\\");
    try {
      window.require("electron").shell.openPath(full).then((err) => {
        if (err) new import_obsidian.Notice("Kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c t\u1EC7p: " + err);
      });
    } catch (e) {
      new import_obsidian.Notice("Kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c t\u1EC7p: " + e.message);
    }
  }
};
var NcvPlugin = class extends import_obsidian.Plugin {
  constructor() {
    super(...arguments);
    __publicField(this, "settings", DEFAULTS);
  }
  async onload() {
    this.settings = Object.assign({}, DEFAULTS, await this.loadData());
    this.registerView(VIEW_TREE, (l) => new TreeView(l, this));
    this.addRibbonIcon("folder-tree", "Nh\xF3m c\xF4ng vi\u1EC7c", () => this.activate(VIEW_TREE));
    this.addCommand({ id: "open-tree", name: "M\u1EDF c\xE2y nh\xF3m c\xF4ng vi\u1EC7c", callback: () => this.activate(VIEW_TREE) });
    this.addCommand({ id: "new-dossier", name: "T\u1EA1o h\u1ED3 s\u01A1 c\xF4ng vi\u1EC7c m\u1EDBi", callback: () => new NewDossierModal(this.app, this).open() });
    this.addCommand({ id: "new-task", name: "Th\xEAm c\xF4ng vi\u1EC7c (TaskNotes)", callback: () => new NewTaskModal(this.app, this).open() });
    this.addCommand({ id: "classify-hold", name: "Ph\xE2n lo\u1EA1i v\u0103n b\u1EA3n t\u1EA1m (th\u01B0 m\u1EE5c g\u1ED1c, 19. KHAC - TAM)", callback: () => this.classifyHold() });
    this.addCommand({ id: "find-guide", name: "T\xECm v\u0103n b\u1EA3n h\u01B0\u1EDBng d\u1EABn", callback: () => new FindModal(this.app, this, "vb1").open() });
    this.addCommand({ id: "find-any", name: "T\xECm v\u0103n b\u1EA3n trong nh\xF3m c\xF4ng vi\u1EC7c", callback: () => new FindModal(this.app, this, "all").open() });
    this.addCommand({ id: "undo-batch", name: "Ho\xE0n t\xE1c \u0111\u1EE3t chuy\u1EC3n file", callback: () => new UndoModal(this.app, this).open() });
    this.addCommand({ id: "make-index", name: "C\u1EADp nh\u1EADt file ch\u1EC9 d\u1EABn c\xE1c nh\xF3m", callback: () => this.makeIndexes() });
    this.addCommand({
      id: "classify-current",
      name: "Ph\xE2n lo\u1EA1i file \u0111ang m\u1EDF",
      checkCallback: (check) => {
        const f = this.app.workspace.getActiveFile();
        if (!f) return false;
        if (!check) new ClassifyModal(this.app, this, [f]).open();
        return true;
      }
    });
    this.registerEvent(this.app.workspace.on("file-menu", (menu, file) => {
      if (file instanceof import_obsidian.TFile) menu.addItem((i) => i.setTitle("Ph\xE2n lo\u1EA1i v\xE0o nh\xF3m c\xF4ng vi\u1EC7c").setIcon("folder-tree").onClick(() => new ClassifyModal(this.app, this, [file]).open()));
    }));
    this.addSettingTab(new NcvSettingTab(this.app, this));
    let hen = null;
    const bao = (f, oldPath) => {
      const r = this.root().path;
      const pr = this.partyRoot();
      const trong = (p) => !!p && (!r || r === "/" || p === r || p.startsWith(r + "/") || !!pr && (p === pr.path || p.startsWith(pr.path + "/")));
      if (!trong(f.path) && !trong(oldPath)) return;
      if (hen !== null) window.clearTimeout(hen);
      hen = window.setTimeout(() => {
        hen = null;
        this.refreshViews();
      }, 1e3);
    };
    this.app.workspace.onLayoutReady(() => {
      this.registerEvent(this.app.vault.on("create", (f) => {
        bao(f);
        if (f instanceof import_obsidian.TFile && f.path.startsWith(this.root().path + "/")) window.setTimeout(() => this.kiemTrung(f), 1500);
      }));
      this.registerEvent(this.app.vault.on("delete", (f) => bao(f)));
      this.registerEvent(this.app.metadataCache.on("changed", (f) => {
        if (!f.path.startsWith((0, import_obsidian.normalizePath)(this.tasknotesFolder()) + "/")) return;
        if (hen !== null) window.clearTimeout(hen);
        hen = window.setTimeout(() => {
          hen = null;
          this.refreshViews();
        }, 1e3);
      }));
      this.registerEvent(this.app.vault.on("rename", (f, old) => bao(f, old)));
    });
  }
  /** 🚩 Thư mục hồ sơ chi bộ: theo Cài đặt (`partyFolder`), không thì tìm thư mục tên `03. PARTY CELL` có đường ngắn nhất. */
  partyRoot() {
    const v = this.app.vault;
    const set = (this.settings.partyFolder || "").trim();
    if (set) {
      const f = v.getAbstractFileByPath((0, import_obsidian.normalizePath)(set));
      if (f instanceof import_obsidian.TFolder) return f;
    }
    let found = null;
    for (const f of v.getAllLoadedFiles()) {
      if (f instanceof import_obsidian.TFolder && f.name === "03. PARTY CELL" && (!found || f.path.length < found.path.length)) found = f;
    }
    return found;
  }
  root() {
    const v = this.app.vault;
    const set = this.settings.rootFolder.trim();
    if (set) {
      const f = v.getAbstractFileByPath((0, import_obsidian.normalizePath)(set));
      if (f instanceof import_obsidian.TFolder) return f;
    }
    let found = null;
    for (const f of v.getAllLoadedFiles()) {
      if (f instanceof import_obsidian.TFolder && f.name === "03. NHOM CONG VIEC") {
        if (!found || f.path.length < found.path.length) found = f;
      }
    }
    return found || v.getRoot();
  }
  rp(rel) {
    const r = this.root().path;
    return !r || r === "/" ? rel : r + "/" + rel;
  }
  async activate(type) {
    let leaf = this.app.workspace.getLeavesOfType(type)[0];
    if (!leaf) {
      leaf = this.app.workspace.getRightLeaf(false);
      await leaf.setViewState({ type, active: true });
    }
    this.app.workspace.revealLeaf(leaf);
  }
  refreshViews() {
    this.app.workspace.getLeavesOfType(VIEW_TREE).forEach((l) => l.view.render());
  }
  openInExplorer(f) {
    const ad = this.app.vault.adapter;
    const full = ad.getFullPath ? ad.getFullPath(f.path) : ad.basePath + "/" + f.path;
    try {
      const shell = window.require("electron").shell;
      if (f instanceof import_obsidian.TFile) shell.showItemInFolder(full.replace(/\//g, "\\"));
      else shell.openPath(full).then((err) => {
        if (err) new import_obsidian.Notice("Kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c th\u01B0 m\u1EE5c: " + err);
      });
    } catch (e) {
      new import_obsidian.Notice("Kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c Windows Explorer: " + e.message);
    }
  }
  reveal(f) {
    const fe = this.app.workspace.getLeavesOfType("file-explorer")[0];
    const v = fe && fe.view;
    if (v && v.revealInFolder) {
      v.revealInFolder(f);
      this.app.workspace.revealLeaf(fe);
    } else new import_obsidian.Notice(f.path);
  }
  /** Dùng cho plugin khác (LMH WorkSpace): mở hộp phân loại có xem trước cho các file đã cho. */
  classifyPaths(paths, opts = {}) {
    const fs = [];
    const peek = /* @__PURE__ */ new Map();
    paths.forEach((p, i) => {
      const f = this.app.vault.getAbstractFileByPath((0, import_obsidian.normalizePath)(p));
      if (!(f instanceof import_obsidian.TFile)) return;
      fs.push(f);
      const pp = opts.peekPaths && opts.peekPaths[i];
      const pf = pp ? this.app.vault.getAbstractFileByPath((0, import_obsidian.normalizePath)(pp)) : null;
      if (pf instanceof import_obsidian.TFile) peek.set(f.path, pf);
    });
    if (!fs.length) {
      new import_obsidian.Notice("Kh\xF4ng t\xECm th\u1EA5y file c\u1EA7n ph\xE2n lo\u1EA1i");
      return;
    }
    new ClassifyModal(this.app, this, fs, !!opts.copy, peek, null, 0, opts.onDone).open();
  }
  /** File của nhóm nằm NGOÀI mục 1/2/3 (đúng con số "N chưa xếp" trên thẻ). */
  unsortedFiles(g) {
    const out = [];
    const walk = (f) => f.children.forEach((c) => {
      if (c instanceof import_obsidian.TFolder) {
        if ([M1, M2, M3].indexOf(c.name) < 0) walk(c);
      } else if (c instanceof import_obsidian.TFile && !(c.extension === "md" && c.basename === f.name)) out.push(c);
    });
    walk(g);
    return out;
  }
  sortGroup(g) {
    const fs = this.unsortedFiles(g).filter((f) => !PROTECTED.test(f.path));
    if (!fs.length) {
      new import_obsidian.Notice("Nh\xF3m n\xE0y kh\xF4ng c\xF2n file ch\u01B0a x\u1EBFp");
      return;
    }
    const N = 60;
    new ClassifyModal(this.app, this, fs.slice(0, N), false, /* @__PURE__ */ new Map(), g, Math.max(0, fs.length - N)).open();
  }
  /** File thả thẳng vào thư mục gốc NCV (chưa vào nhóm nào), không tính ghi chú .md. */
  rootLoose() {
    return this.root().children.filter((c) => c instanceof import_obsidian.TFile && c.extension !== "md");
  }
  /** Mọi file chờ phân loại: file ở thư mục gốc + file trong 19. KHAC - TAM (trừ thư mục lưu tham khảo, trùng lặp). */
  pendingFiles() {
    const files = this.rootLoose();
    const hold = this.app.vault.getAbstractFileByPath(this.rp(this.settings.holdFolder));
    const walk = (f) => f.children.forEach((c) => {
      if (c instanceof import_obsidian.TFolder) {
        if (!/tham khao|tham khảo|trung lap|trùng lặp/i.test(c.name)) walk(c);
      } else if (c instanceof import_obsidian.TFile && c.extension !== "md") files.push(c);
    });
    if (hold instanceof import_obsidian.TFolder) walk(hold);
    return files;
  }
  classifyHold() {
    const files = this.pendingFiles();
    if (!files.length) {
      new import_obsidian.Notice("Kh\xF4ng c\xF2n file c\u1EA7n ph\xE2n lo\u1EA1i");
      return;
    }
    new ClassifyModal(this.app, this, files.slice(0, 25)).open();
  }
  /* nhat ky */
  logPath() {
    return (0, import_obsidian.normalizePath)(this.rp(this.settings.logFile));
  }
  async readLog() {
    const p = this.logPath();
    if (!await this.app.vault.adapter.exists(p)) return [];
    try {
      return JSON.parse(await this.app.vault.adapter.read(p));
    } catch (e) {
      return [];
    }
  }
  async logBatch(moves, copy = false) {
    if (!moves.length) return;
    const log = await this.readLog();
    log.push({ id: String(Date.now()), time: (/* @__PURE__ */ new Date()).toLocaleString("vi-VN"), moves, copy: copy || void 0 });
    const p = this.logPath();
    await ensureFolder(this.app, p.substring(0, p.lastIndexOf("/")));
    await this.app.vault.adapter.write(p, JSON.stringify(log, null, 1));
  }
  async undoBatch(id) {
    const log = await this.readLog();
    const b = log.find((x) => x.id === id);
    if (!b) return 0;
    let n = 0;
    for (const m of [...b.moves].reverse()) {
      const f = this.app.vault.getAbstractFileByPath(m.to);
      if (!(f instanceof import_obsidian.TFile)) continue;
      const back = await uniquePath(this.app, m.from);
      await ensureFolder(this.app, back.substring(0, back.lastIndexOf("/")));
      await this.app.fileManager.renameFile(f, back);
      n++;
    }
    b.undone = true;
    await this.app.vault.adapter.write(this.logPath(), JSON.stringify(log, null, 1));
    return n;
  }
  /* file chi dan: chi cap nhat khoi giua hai dau moc, khong ghi de noi dung khac */
  async makeIndexes() {
    const A = "<!-- ncv:start -->", Z = "<!-- ncv:end -->";
    let n = 0;
    for (const g of groupFolders(this.app, this.root())) {
      const lines = ["## C\u1EA5u tr\xFAc hi\u1EC7n c\xF3 (c\u1EADp nh\u1EADt " + iso(/* @__PURE__ */ new Date()) + ")", ""];
      const walk = (f, d) => {
        f.children.filter((c) => c instanceof import_obsidian.TFolder).sort((a, b) => a.name.localeCompare(b.name)).forEach((s) => {
          lines.push("  ".repeat(d) + "- " + s.name + " (" + countFiles(s) + " file)");
          if (d < 2) walk(s, d + 1);
        });
      };
      walk(g, 0);
      const block = A + "\n" + lines.join("\n") + "\n" + Z;
      const p = (0, import_obsidian.normalizePath)(g.path + "/" + g.name + ".md");
      const ex = this.app.vault.getAbstractFileByPath(p);
      if (ex instanceof import_obsidian.TFile) {
        const txt = await this.app.vault.read(ex);
        const i = txt.indexOf(A), j = txt.indexOf(Z);
        await this.app.vault.modify(ex, i >= 0 && j > i ? txt.slice(0, i) + block + txt.slice(j + Z.length) : txt.replace(/\s*$/, "\n\n") + block + "\n");
      } else await this.app.vault.create(p, "# " + g.name + "\n\n" + block + "\n");
      n++;
    }
    new import_obsidian.Notice("\u0110\xE3 c\u1EADp nh\u1EADt file ch\u1EC9 d\u1EABn c\u1EE7a " + n + " nh\xF3m");
  }
  /** Việc đang mở trong TaskNotes (tag task, chưa Done/Archived), đọc từ bộ nhớ đệm metadata. */
  viecMo() {
    var _a;
    const folder = (0, import_obsidian.normalizePath)(this.tasknotesFolder()) + "/";
    const out = [];
    for (const f of this.app.vault.getMarkdownFiles()) {
      if (!f.path.startsWith(folder)) continue;
      const fm = (_a = this.app.metadataCache.getFileCache(f)) == null ? void 0 : _a.frontmatter;
      if (!fm) continue;
      const tags = [].concat(fm.tags || []).map(String);
      if (tags.indexOf("task") < 0) continue;
      if (/^(done|archived|xong)$/i.test(String(fm.status || ""))) continue;
      const lap = !!fm.recurrence;
      const xong = [].concat(fm.complete_instances || []).map((x) => String(x).slice(0, 10));
      const han = lap ? hanKeTiep(String(fm.recurrence), xong) : String(fm.due || fm.scheduled || "").slice(0, 10);
      out.push({ file: f, title: String(fm.title || f.basename), han, lap, nhom: [].concat(fm.contexts || []).map(String) });
    }
    return out.sort((a, b) => (a.han || "9999").localeCompare(b.han || "9999"));
  }
  viecCuaNhom(g) {
    const no = groupNo(g);
    return this.viecMo().filter((v) => v.nhom.some((c) => c === g || !!no && c.startsWith(no + ".")));
  }
  async doiGhim(g) {
    const ds = (this.settings.ghim || []).filter((x) => x !== g);
    if (ds.length === (this.settings.ghim || []).length) ds.push(g);
    this.settings.ghim = ds;
    await this.saveSettings();
    this.refreshViews();
  }
  /** File mới vào NCV trong `ngay` ngày (theo ngày tạo), mới nhất trước. */
  moiThem(ngay = 7) {
    const r = this.root().path + "/";
    const tu = Date.now() - ngay * 864e5;
    return this.app.vault.getFiles().filter((f) => {
      if (!f.path.startsWith(r) || f.stat.ctime < tu) return false;
      const rel = f.path.substring(r.length);
      if (rel.startsWith("_HOP-NHAT") || /LUU THAM KHAO/.test(rel)) return false;
      return !(f.extension === "md" && f.parent && f.basename === f.parent.name);
    }).sort((a, b) => b.stat.ctime - a.stat.ctime);
  }
  /** Báo trùng: file mới (không phải .md) có nội dung giống hệt file đã có trong NCV. */
  async kiemTrung(f) {
    if (f.extension === "md" || f.stat.size === 0 || f.stat.size > 5e7) return;
    const r = this.root().path + "/";
    const cung = this.app.vault.getFiles().filter((x) => x !== f && x.path.startsWith(r) && x.stat.size === f.stat.size && !x.path.startsWith(r + "_HOP-NHAT"));
    if (!cung.length) return;
    const bam = async (x) => {
      const b = await crypto.subtle.digest("SHA-256", await this.app.vault.readBinary(x));
      return Array.from(new Uint8Array(b)).map((v) => v.toString(16).padStart(2, "0")).join("");
    };
    try {
      const h = await bam(f);
      for (const x of cung) {
        if (await bam(x) === h) {
          new import_obsidian.Notice("\u26A0 File tr\xF9ng n\u1ED9i dung:\n" + f.name + "\ngi\u1ED1ng h\u1EC7t\n" + x.path.substring(r.length) + "\nN\u1EBFu kh\xF4ng c\u1EA7n, th\u1EA7y xo\xE1 b\u1EA3n m\u1EDBi.", 15e3);
          return;
        }
      }
    } catch (e) {
    }
  }
  /* cong viec: ghi thanh ghi chu TaskNotes */
  tasknotesFolder() {
    var _a, _b, _c;
    const tn = (_b = (_a = this.app.plugins) == null ? void 0 : _a.plugins) == null ? void 0 : _b.tasknotes;
    return ((_c = tn == null ? void 0 : tn.settings) == null ? void 0 : _c.tasksFolder) || this.settings.tasksFolder;
  }
  async createTask(ten, nhom, han, lap, ghi) {
    var _a, _b;
    const tn = (_b = (_a = this.app.plugins) == null ? void 0 : _a.plugins) == null ? void 0 : _b.tasknotes;
    if (!tn) new import_obsidian.Notice("TaskNotes ch\u01B0a b\u1EADt; vi\u1EC7c v\u1EABn \u0111\u01B0\u1EE3c t\u1EA1o nh\u01B0ng ch\u01B0a hi\u1EC7n trong TaskNotes");
    const folder = (0, import_obsidian.normalizePath)(this.tasknotesFolder());
    await ensureFolder(this.app, folder);
    const safe = ten.replace(/[\\/:*?"<>|]/g, "-");
    const path = await uniquePath(this.app, (0, import_obsidian.normalizePath)(folder + "/" + safe + ".md"));
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const fm = ["---", 'title: "' + ten.replace(/"/g, '\\"') + '"', "status: To-do", "priority: normal", "due: " + han, "tags:", "  - task"];
    if (nhom) fm.push("contexts:", '  - "' + nhom + '"');
    const rr = rrule(lap, han);
    if (rr) {
      fm.splice(fm.indexOf("due: " + han), 1);
      fm.push('recurrence: "' + rr + '"', "recurrence_anchor: scheduled", "scheduled: " + han);
    }
    fm.push("dateCreated: " + now, "dateModified: " + now, "---", "", ghi, "");
    await this.app.vault.create(path, fm.join("\n"));
    new import_obsidian.Notice("\u0110\xE3 th\xEAm vi\u1EC7c: " + ten);
  }
  async saveSettings() {
    await this.saveData(this.settings);
  }
};
var NcvSettingTab = class extends import_obsidian.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    __publicField(this, "plugin", plugin);
  }
  display() {
    const { containerEl } = this;
    containerEl.empty();
    const s = this.plugin.settings;
    const txt = (name, desc, get, set) => new import_obsidian.Setting(containerEl).setName(name).setDesc(desc).addText((t) => t.setValue(get()).onChange(async (v) => {
      set(v.trim());
      await this.plugin.saveSettings();
    }));
    txt("Th\u01B0 m\u1EE5c g\u1ED1c nh\xF3m c\xF4ng vi\u1EC7c", "\u0110\u01B0\u1EDDng d\u1EABn trong vault t\u1EDBi 03. NHOM CONG VIEC. \u0110\u1EC3 tr\u1ED1ng \u0111\u1EC3 t\u1EF1 t\xECm.", () => s.rootFolder, (v) => {
      s.rootFolder = v;
    });
    txt("Th\u01B0 m\u1EE5c h\u1ED3 s\u01A1 chi b\u1ED9", "\u0110\u01B0\u1EDDng d\u1EABn trong vault t\u1EDBi 03. PARTY CELL (tab \u{1F6A9} Chi b\u1ED9). \u0110\u1EC3 tr\u1ED1ng \u0111\u1EC3 t\u1EF1 t\xECm.", () => s.partyFolder || "", (v) => {
      s.partyFolder = v;
    });
    txt("Th\u01B0 m\u1EE5c vi\u1EC7c d\u1EF1 ph\xF2ng", "Ch\u1EC9 d\xF9ng khi kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c th\u01B0 m\u1EE5c vi\u1EC7c c\u1EE7a TaskNotes.", () => s.tasksFolder, (v) => {
      s.tasksFolder = v || DEFAULTS.tasksFolder;
    });
    txt("N\u0103m h\u1ECDc m\u1EB7c \u0111\u1ECBnh", "", () => s.defaultYear, (v) => {
      s.defaultYear = v;
    });
    txt("Th\u01B0 m\u1EE5c ch\u1EDD x\u1EED l\xFD", "", () => s.holdFolder, (v) => {
      s.holdFolder = v || DEFAULTS.holdFolder;
    });
    txt("File nh\u1EADt k\xFD ho\xE0n t\xE1c", "\u0110\u01B0\u1EDDng d\u1EABn t\xEDnh t\u1EEB th\u01B0 m\u1EE5c g\u1ED1c nh\xF3m c\xF4ng vi\u1EC7c.", () => s.logFile, (v) => {
      s.logFile = v || DEFAULTS.logFile;
    });
    new import_obsidian.Setting(containerEl).setName("\u0110\u1ECDc n\u1ED9i dung khi ph\xE2n lo\u1EA1i").setDesc("\u0110\u1ECDc kho\u1EA3ng 1.500 k\xFD t\u1EF1 \u0111\u1EA7u c\u1EE7a file .md v\xE0 .txt. File kh\xE1c ch\u1EC9 x\xE9t t\xEAn v\xE0 th\u01B0 m\u1EE5c.").addToggle((t) => t.setValue(s.readContent).onChange(async (v) => {
      s.readContent = v;
      await this.plugin.saveSettings();
    }));
  }
};

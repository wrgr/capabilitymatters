/** Match the public web collection to the printed folios of the 280-page reading draft. */
export const textbook = import.meta.env.BASE_URL + "capability-matters-casebook-draft.pdf";
export const appendix = import.meta.env.BASE_URL + "capability-matters-appendix.pdf";

// Case IDs are stable across editions. They are not page or chapter numbers.
export const chapters = [
  { title: "When can a person intervene?", page: 21, cases: [
    { id: 1, title: "Therac-25", page: 22, role: "Key" },
    { id: 5, title: "The Epic Sepsis Model", page: 29, role: "Core" },
    { id: 32, title: "Finding overdue screenings", page: 33, role: "Core" },
    { id: 29, title: "Which errors did the observers count?", page: 37, role: "Selected" },
  ] },
  { title: "Who accepts responsibility?", page: 39, cases: [
    { id: 15, title: "I-PASS and the clinical handoff", page: 40, role: "Core" },
    { id: 43, title: "Community referrals in Rwanda", page: 44, role: "Core" },
    { id: 155, title: "Toyota and the call for help", page: 48, role: "Core" },
  ] },
  { title: "What lasts beyond the lesson?", page: 55, cases: [
    { id: 17, title: "Spaced practice in medical training", page: 56, role: "Core" },
    { id: 67, title: "Cognitive Tutor Algebra I", page: 60, role: "Core" },
    { id: 72, title: "ASSISTments in two states", page: 64, role: "Core" },
    { id: 45, title: "What if the result changes direction?", page: 68, role: "Selected" },
  ] },
  { title: "Who did the reasoning?", page: 70, cases: [
    { id: 206, title: "What happens when the tutor leaves?", page: 71, role: "Core" },
    { id: 157, title: "Coding with an AI assistant", page: 75, role: "Core" },
    { id: 68, title: "CIRCUIT and the work of a mentor", page: 79, role: "Key" },
    { id: 77, title: "When should the tutor step in?", page: 85, role: "Selected" },
  ] },
  { title: "What must the supervisor see?", page: 89, cases: [
    { id: 97, title: "The Boeing 737 MAX", page: 90, role: "Key" },
    { id: 104, title: "Asiana Airlines Flight 214", page: 96, role: "Core" },
    { id: 121, title: "Coordinated collision avoidance", page: 100, role: "Core" },
  ] },
  { title: "Which support belongs in the test?", page: 105, cases: [
    { id: 117, title: "Crew resource management", page: 106, role: "Core" },
    { id: 208, title: "Should the aid stay in the room?", page: 110, role: "Core" },
    { id: 119, title: "The Aviation Safety Reporting System", page: 114, role: "Core" },
    { id: 19, title: "Who can stop the procedure?", page: 118, role: "Selected" },
  ] },
  { title: "Is more training justified?", page: 123, cases: [
    { id: 126, title: "What keeps an F-35 on the ground?", page: 124, role: "Core" },
    { id: 124, title: "Two collisions at sea", page: 128, role: "Core" },
    { id: 140, title: "A new test for surface warfare officers", page: 132, role: "Core" },
  ] },
  { title: "How far does a pass travel?", page: 137, cases: [
    { id: 14, title: "Learning a procedure to a standard", page: 138, role: "Key" },
    { id: 141, title: "The DARPA Digital Tutor", page: 144, role: "Core" },
    { id: 173, title: "SUBSAFE across the life of a fleet", page: 148, role: "Core" },
    { id: 16, title: "Can simulation replace clinical hours?", page: 152, role: "Selected" },
  ] },
  { title: "What would change the next version?", page: 157, cases: [
    { id: 154, title: "Revising a control room", page: 158, role: "Core" },
    { id: 143, title: "Knight Capital’s software release", page: 162, role: "Core" },
    { id: 95, title: "Schoolwide behavior support", page: 166, role: "Core" },
    { id: 66, title: "What travels from one school to another?", page: 171, role: "Selected" },
  ] },
  { title: "Who receives the gains?", page: 173, cases: [
    { id: 207, title: "Who gets the gains from training?", page: 174, role: "Key" },
    { id: 62, title: "The Gates teaching initiative", page: 180, role: "Core" },
    { id: 74, title: "Who develops a scientific idea?", page: 184, role: "Core" },
    { id: 80, title: "A local gain and an inconclusive average", page: 188, role: "Selected" },
  ] },
  { title: "What survives a disruption?", page: 193, cases: [
    { id: 161, title: "The Texas City refinery explosion", page: 194, role: "Core" },
    { id: 167, title: "Hurricane Pam and Hurricane Katrina", page: 198, role: "Key" },
    { id: 178, title: "Coordination in humanitarian relief", page: 205, role: "Core" },
  ] },
  { title: "Who never enters the record?", page: 210, cases: [
    { id: 26, title: "When an oximeter misses low oxygen", page: 211, role: "Core" },
    { id: 25, title: "Restoring kidney waiting time", page: 215, role: "Core" },
    { id: 201, title: "Aadhaar and access to food benefits", page: 219, role: "Core" },
  ] },
  { title: "Can a challenge arrive in time?", page: 227, cases: [
    { id: 49, title: "Ofqual and calculated grades in England", page: 228, role: "Core" },
    { id: 191, title: "Robodebt and the burden of proof", page: 233, role: "Key" },
    { id: 184, title: "Evidence from Post Office Horizon", page: 239, role: "Core" },
  ] },
  { title: "When should a system stay off?", page: 245, cases: [
    { id: 183, title: "The Tempe automated driving test", page: 246, role: "Core" },
    { id: 200, title: "Driverless rides and access to help", page: 250, role: "Core" },
    { id: 53, title: "inBloom and the right to object", page: 254, role: "Core" },
    { id: 91, title: "Which request should become a feature?", page: 258, role: "Selected" },
  ] },
];

const readings = new Map(chapters.flatMap(({cases}, index) =>
  cases.map(c => [c.id, { ...c, chapter: index + 1 }] as const)
));

// Appendix labels include A on paper. PDF viewers expect a numeric page.
const comparisons = new Map([
  [130, { page: 16, after: 121 }],
  [163, { page: 42, after: 161 }],
  [194, { page: 36, after: 143 }],
]);

/** Resolve a study to its reading, including the textbook starting point for appendix entries. */
export function readingFor(id: number) {
  const entry = readings.get(id);
  if (entry) return {
    label: `${entry.role} case ${id} · Chapter ${entry.chapter}`,
    href: `${textbook}#page=${entry.page}`,
    page: `Textbook p. ${entry.page}`,
    after: undefined,
  };
  const reference = comparisons.get(id);
  const after = reference && readings.get(reference.after);
  if (!reference || !after) throw new Error(`Missing casebook location for Case ${id}`);
  return {
    label: `Case ${id} · Reference appendix`,
    href: `${appendix}#page=${reference.page}`,
    page: `Appendix p. A${reference.page}`,
    after,
  };
}

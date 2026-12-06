/** Every URL in the app, in one place. Use these instead of hard-coding strings. */
export const paths = {
  home: "/",
  graduates: "/graduates",
  createGraduate: "/graduates/create",
  viewGraduate: (graduateId = ":graduateId") => `/graduates/${graduateId}`,
  updateGraduate: (graduateId = ":graduateId") => `/graduates/${graduateId}/edit`,
};

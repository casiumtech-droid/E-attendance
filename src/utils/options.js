import { uniqueValues } from "./collections.js";

export function getSessionOptions(data) {
  return uniqueValues(
    [data.settings.session],
    data.students.map((row) => row.session),
    data.lecturers.map((row) => row.session),
    data.courses.map((row) => row.session),
    data.attendance.map((row) => row.session),
  );
}

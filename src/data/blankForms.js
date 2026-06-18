export function blankForms() {
  return {
    student: {
      uid: "",
      matricNo: "",
      fullName: "",
      department: "",
      level: "",
      session: "",
      status: "Active",
      editIndex: "",
    },
    lecturer: {
      lecturerId: "",
      lecturerName: "",
      department: "",
      session: "",
      status: "Active",
      editIndex: "",
    },
    course: {
      courseCode: "",
      courseTitle: "",
      department: "",
      level: "",
      semester: "First Semester",
      session: "",
      editIndex: "",
    },
    courseCard: {
      courseUid: "",
      courseCode: "",
      lecturerId: "",
      session: "",
      semester: "First Semester",
    },
    studentCourse: {
      matricNo: "",
      courseCode: "",
      session: "",
      semester: "First Semester",
    },
    lecturerCourse: {
      lecturerId: "",
      courseCode: "",
      session: "",
      semester: "First Semester",
    },
    settings: {
      session: "",
      semester: "First Semester",
    },
  };
}

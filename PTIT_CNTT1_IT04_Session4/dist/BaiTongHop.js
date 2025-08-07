"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Danh sách sinh viên
const students = [];
// Thêm sinh viên
const createStudent = (student) => {
    students.push(student);
};
// Cập nhật sinh viên
const updateStudent = (id, newStudent) => {
    const findStudent = students.findIndex((st) => st.id === id);
    if (findStudent === -1) {
        console.log("Không tìm thấy sinh viên");
    }
    else {
        students[findStudent] = newStudent;
    }
};
// Xoá sinh viên
const deleteStudent = (id) => {
    const findStudent = students.findIndex((st) => st.id === id);
    if (findStudent !== -1) {
        students.splice(findStudent, 1);
    }
    else {
        console.log("Không tìm thấy sinh viên");
    }
};
// Type Guard: kiểm tra kiểu number
const isNumber = (scores) => {
    return typeof scores === "number";
};
// Chuyển đổi điểm chữ sang số
const convertScoreToNumber = (score) => {
    const scoreMap = {
        A: 10,
        B: 8,
        C: 6,
        D: 4
    };
    return scoreMap[score.toUpperCase()] ?? 0; // Nếu không có thì trả về 0
};
// Tính điểm trung bình
const calculateAvg = (student) => {
    const total = student.subject.reduce((sum, subj) => {
        if (isNumber(subj.scores)) {
            return sum + subj.scores;
        }
        else {
            return sum + convertScoreToNumber(subj.scores);
        }
    }, 0);
    const avg = total / student.subject.length;
    console.log(`Điểm trung bình của ${student.name} là: ${avg.toFixed(2)}`);
};
// TEST
const testStudent = {
    id: 1,
    name: "Cát",
    age: 23,
    subject: [
        { subjectName: "HTML", scores: 10 },
        { subjectName: "CSS", scores: "A" },
        { subjectName: "JS", scores: "B" }
    ]
};
createStudent(testStudent);
calculateAvg(testStudent);
//# sourceMappingURL=BaiTongHop.js.map
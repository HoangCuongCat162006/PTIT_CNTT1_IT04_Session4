// Khai báo kiểu dữ liệu
type Subject = {
    subjectName: string;
    scores: string | number;
}

type Student = {
    id: number;
    name: string;
    age: number | string;
    subject: Subject[];
}

// Danh sách sinh viên
const students: Student[] = [];

// Thêm sinh viên
const createStudent = (student: Student): void => {
    students.push(student);
}

// Cập nhật sinh viên
const updateStudent = (id: number, newStudent: Student): void => {
    const findStudent = students.findIndex((st) => st.id === id);
    if (findStudent === -1) {
        console.log("Không tìm thấy sinh viên");
    } else {
        students[findStudent] = newStudent;
    }
}

// Xoá sinh viên
const deleteStudent = (id: number): void => {
    const findStudent = students.findIndex((st) => st.id === id);
    if (findStudent !== -1) {
        students.splice(findStudent, 1);
    } else {
        console.log("Không tìm thấy sinh viên");
    }
}

// Type Guard: kiểm tra kiểu number
const isNumber = (scores: string | number): scores is number => {
    return typeof scores === "number";
}

// Chuyển đổi điểm chữ sang số
const convertScoreToNumber = (score: string): number => {
    const scoreMap: { [key: string]: number } = {
        A: 10,
        B: 8,
        C: 6,
        D: 4
    };
    return scoreMap[score.toUpperCase()] ?? 0; // Nếu không có thì trả về 0
}

// Tính điểm trung bình
const calculateAvg = (student: Student): void => {
    const total = student.subject.reduce((sum, subj) => {
        if (isNumber(subj.scores)) {
            return sum + subj.scores;
        } else {
            return sum + convertScoreToNumber(subj.scores);
        }
    }, 0);

    const avg = total / student.subject.length;
    console.log(`Điểm trung bình của ${student.name} là: ${avg.toFixed(2)}`);
}


// TEST
const testStudent: Student = {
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

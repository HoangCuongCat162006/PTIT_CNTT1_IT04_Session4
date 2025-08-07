function printStudentInfo(student) {
  console.log(
    `Ten toi la ${student.name}, toi ${student.age} tuoi, email cua toi la ${student.email}.`
  );
}
let sinhVien = {
  name: "Cat",
  age: 19,
  email: "Cat@gmail.com",
};
printStudentInfo(sinhVien);

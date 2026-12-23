let students = [
    { name: "Rahul", marks: 80 },
    { name: "Priyansh", marks: 35 },
    { name: "Amit", marks: 65 },
    { name: "Neha", marks: 25 },
    { name: "Raj", marks: 90 }
];

let results = students.map(student => {
    return {
        name: student.name,
        marks: student.marks,
        status: student.marks >= 40 ? "Pass" : "Fail"
    };
});

let students = [
    { id: 1, name: "Rahul", marks: 85 },
    { id: 2, name: "Priyansh", marks: 92 },
    { id: 3, name: "Amit", marks: 65 },
    { id: 4, name: "Neha", marks: 78 },
    { id: 5, name: "Karan", marks: 45 },
    { id: 6, name: "Sneha", marks: 70 }
];

// 1. find() 
let student = students.find(s => s.id === 3);
console.log("Student with ID 3:", student);

// 2. filter() 
let above70 = students.filter(s => s.marks > 70);
console.log("Students scoring above 70:", above70);

// 3. some()
let hasFailed = students.some(s => s.marks < 40);
console.log("Any student failed?", hasFailed);

// 4. every()
let allPassed = students.every(s => s.marks >= 40);
console.log("All students passed?", allPassed);

// 5. sort()
let sortedStudents = [...students].sort((a, b) => b.marks - a.marks);
console.log("Students sorted by marks:", sortedStudents);                   

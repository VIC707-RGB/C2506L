let students = [
  { name: "An", age: 20 },
  { name: "Bình", age: 21 },
  { name: "Châu", age: 20 },
  { name: "Dũng", age: 22 }
];

// Tạo object nhóm theo tuổi
let groupedByAge = {};

students.forEach(student => {
  if (!groupedByAge[student.age]) {
    groupedByAge[student.age] = [];
  }
  groupedByAge[student.age].push(student.name);
});

// In ra màn hình
for (let age in groupedByAge) {
  console.log(`Tuổi ${age}: ${groupedByAge[age].join(", ")}`);
}




let numbers = [1, 2, 3, 2, 4, 2, 5, 3, 3, 3, 2];

let count = {};

numbers.forEach(num => {
  if (count[num]) {
    count[num]++;
  } else {
    count[num] = 1;
  }
});

// In ra kết quả
for (let num in count) {
  console.log(`Số ${num} xuất hiện ${count[num]} lần`);
}

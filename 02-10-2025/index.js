//EX1---------------------------------------------------------------------------------------------------
let student = {
  name: "Nguyen Van A",
  age: 20,
  gender: "male",
  scores: {
    math: 8,
    english: 7,
    science: 9
  }
};

// In ra tên và tuổi
console.log("Tên:", student.name);
console.log("Tuổi:", student.age);

// Tính điểm trung bình
let avg =
  (student.scores.math +
   student.scores.english +
   student.scores.science) / 3;
console.log("Điểm trung bình:", avg.toFixed(2));

//Thêm thuộc tính address
student.address = "Ha Noi";
console.log("Sau khi thêm address:", student);

//Xóa thuộc tính gender
delete student.gender;
console.log("Sau khi xóa gender:", student);

//EX2---------------------------------------------------------------------------------------------------

let products = [
  { id: 1, name: "Laptop", price: 1500 },
  { id: 2, name: "Phone", price: 800 },
  { id: 3, name: "Tablet", price: 600 }
];

//Viết hàm getProductById(id)
function getProductById(id) {
  return products.find(p => p.id === id);
}
console.log("Tìm sản phẩm id=2:", getProductById(2));

//Viết hàm getTotalPrice()
function getTotalPrice() {
  return products.reduce((sum, p) => sum + p.price, 0);
}
console.log("Tổng giá tất cả sản phẩm:", getTotalPrice());

//Thêm sản phẩm mới
products.push({ id: 4, name: "Headphone", price: 200 });
console.log("Danh sách sau khi thêm:", products);

//In tên sản phẩm có giá > 700
let expensiveProducts = products
  .filter(p => p.price > 700)
  .map(p => p.name);
console.log("Sản phẩm có giá > 700:", expensiveProducts);

let studentsString = "Quý, Nam, Lan, Hùng, Nam";
let students = studentsString.split(" ");
students.reverse();
// Phương thức reverse có thay đổi mảng gốc
let searchIndex = students.includes("Lan");
if(searchIndex) {
    console.log("Tên Lan tồn tại trong mảng");
} else {
    console.log("Tên Lan không tồn tại trong mảng");
}
console.log(students.indexOf("Nam"));

let price = [100, 200, 300, 400];
for(let element of price) {
    console.log(price);
}
for(let index in price) {
    console.log(price[index]);
}
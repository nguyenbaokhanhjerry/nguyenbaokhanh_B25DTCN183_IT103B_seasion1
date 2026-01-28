let nameBook = prompt("Nhập tên sách: ");
let yearBook = prompt("Nhập năm xuất bản sách: ");
let newYearBook = Number(yearBook);
let year = new Date().getFullYear();
let ageBook = year - newYearBook;
console.log("Sách: ", nameBook);
console.log("Năm xuất bản: ", ageBook);

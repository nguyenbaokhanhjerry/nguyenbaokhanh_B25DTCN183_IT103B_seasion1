let nameBook = prompt("Nhập tên sách:");
let serialNumber = prompt("nhập số thứ tự của sách trong thư viện:");
let normalBookName = nameBook.trim().toUpperCase();
let bookCode = `LIB - ${normalBookName} - ${serialNumber}`;
console.log("Tên sách gốc:", nameBook);
console.log("Mã sách sau chuẩn hóa:", bookCode);

// false
// 0
// 0n - великі числа
// ""
// null
// undefined
// NaN
// -----------------------------
// true, 1
// -----------------------------
// if(умова){
//     [інструкція якщо істина];
//     [інструкція якщо істина];
//     [інструкція якщо істина]
// }else if(умова){
//     [інструкція якщо істина];
//     [інструкція якщо істина]
// }else{
//     [інструкція якщо хиба]
// }
// -----------------------------
// Оператори порівняння
// ==
// !=
// >
// >=
// <=
// ===
// !==
// let a = 3, b = "3";
// console.log(a == b); - true
// console.log(a === b); - false
// -----------------------------
// let a = prompt("Введіть перше число");
// let b = prompt("Введіть друге число");
// let c;
// if (a > b){
//     c = "a > b"
// }else if (a < b){
//     c = "a < b"
// }else{
//     c = "a == b"
// }
// alert(c);
// -----------------------------
// let a = prompt("Введіть перше число");
// let b = prompt("Введіть друге число");
// let c;
//
// if (a > b)c = "a > b";
// else if (a < b)c = "a < b";
// else c = "a == b";
//
// alert(c);
// -----------------------------
// Умова Switch
// let course = prompt("What is your favorite course?"), title;
// switch (course) {
//     case 'figma':
//         title = 'WEB інструменти';
//         break;
//
//     case 'Python':
//     case 'Javascript':
//         title = "Програмування";
//         break;
//
//     case 'frontend':
//     case 'HTML':
//     case 'CSS':
//         title = 'WEB програмування';
//         break;
//
//     default:
//         title = "Не знаю, що ти хочеш!";
//         break;
// }
// alert(title);
// -----------------------------
// Логічні оператори
// let a = 'false', b = false, c = true;
// console.log(!a); //- false
// console.log(!!a); //- true
// console.log(a && c);
// console.log(a || b);
// -----------------------------
// let age = prompt("Скільки тобі років?"), info;
// if (age < 18){
//     info = "школота"
// }else if (age >= 18 && age < 35){
//     info = "призивний"
// }else {
//     info = "ще є шанс"
// }
// alert(info);
// -----------------------------
let name = prompt("What is your name?"),
    greeting = `Вітаємо, ${name || "гість"}!`;
alert(greeting);

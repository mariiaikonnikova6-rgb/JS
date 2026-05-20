// // 1
// for (let i = 1; i <= 10; i++) {
//     console.log(i);
// }
//
// //2
// let N= parseInt(prompt("Enter your number"));
// for (let i = 1; i <= N; i++) {
//     if (i % 2 === 0){
//         console.log(i);
//     }
// }
//
//
// //3
// let N= parseInt(prompt("Enter your number"));
// let sum = 0;
// for (let i = 1; i <= N; i++) {
//     sum = sum + i;
// }

// //4
// let N= parseInt(prompt("Enter your number"));
// for (let i = N; i >= 1; i--) {
//     console.log(i);
// }

//5
// let N= parseInt(prompt("Enter your number"));
// for (let i = 1; i <= 10; i++) {
//     let Y = N*i;
//     console.log(Y);
// }

//6
// let r = 'admin123';
// let IsCore = false;
// do{
//     let p = prompt("Enter your password");
//     IsCore = r === p;
//     console.log('пароль ' + (IsCore ? 'правильний' : 'неправильний'));
// } while (!IsCore);


//7
// let r = 'admin123';
// let count = 0;
// let IsCore = false;
// do{
//     let p = prompt("Enter your password");
//     IsCore = r === p;
//     if(!IsCore){
//         count++;
//     }
//     if(count === 3){
//         break;
//     }
// } while (!IsCore);
// if(IsCore){
//     console.log('Доступ дозволено');
// }
// if(count === 3){
//     console.log('Доступ заблоковано');
// }

//8
// for (let i = 1; i <= 20; i++) {
//     if (i % 2 === 1){
//         continue;
//     }
//     console.log(i);
// }


//9
// let N= prompt("Enter your number");
// let len = N.length;
// console.log(len);


//10
// let count = Math.floor(Math.random() * 1000);
// console.log(count);
// let IsEqual = false;
// do{
//     let N= parseInt(prompt("Enter your number"));
//     let IsLess = (N < count);
//     IsEqual = (N === count);
//     if (IsLess){
//         console.log("Менше");
//     }
//     else if (IsEqual){
//         console.log("Ви вгадали");
//     }
//     else{
//         console.log("Більше");
//     }
// }while(!IsEqual);
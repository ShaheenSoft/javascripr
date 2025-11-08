/** @format */

// // MY COUNTER APP
// const counter = 0;
// let stepUpCounter = 0;
// let selectedNumber = 0;
// //selectedNumber = Number(selectedNumber);
// do {
//   selectedNumber = prompt("please enter a number to increment");
//   selectedNumber = Number(selectedNumber);
//   stepUpCounter += selectedNumber;
//   console.log(stepUpCounter);
// } while (!(stepUpCounter >= 100));
// FOR LOOP STARTING

// let message;
// let Status;
// let myWork = [];
// for (let i = 1; i < 10; i++) {
//   Status = i % 2 ? true : false;

//   message = "lesson" + i + "  " + "  " + "LessonStatus" + Status;
//   myWork[i] = message;
// }
// console.log(message);
// console.log(myWork);

// table snested arrays

// let myTable = [];
// let rows = Number(5);
// let coloumns = Number(5);
// let counter = 0;
// for (let i = 0; i < rows; i++) {
//   let newTable = [];

//   for (let j = 0; j < coloumns; j++) {
//     newTable.push(counter);
//     counter++;
//   }
//   myTable.push(newTable);
// }
// console.log(myTable);
// console.table(myTable);

// const gridArray = [];
// let numberofCells = Number(64);
// let counter = 0;
// let row;
// for (let i = 0; i < numberofCells + 1; i++) {
//   if (counter % 8) {
//     if (!row == undefined) {
//       gridArray.push(row);
//     }

//     row = [];
//   }
//   counter++;
//   let mytemp = counter;
//   row.push(mytemp);
// }
// console.table(gridArray);
// console.log("hello world");

//my own example

// let myTable = [];
// let rows = 3;
// let cols = 3;

// for (let x = 0; x < rows + 1; x++) {
//   let indexNumber = [];
//   let counter = 0;

//   for (j = 0; j < cols + 1; j++) {
//     counter++;
//     let myName = "adnan" + counter;
//     console.log(counter);
//     indexNumber.push(myName);
//   }
//   myTable.push(indexNumber);
// }

// console.log(myTable);
// console.table(myTable);
// ////checking here\

// // / let nameTable = [];
// // // let rows = 5;
// // // let cols = 5;
// // //
// // //
// // // for (i = 0; i < 5; i++) {
// // //   let indexNumber = [];
// // //   for (j = 0; j < 5; j++) {
// // //     let myName = "adnan" + nameId;

// // //     indexNumber.push(myName);
// // //     nameId++;
// // //   }
// // //   nameTable.push(indexNumber);
// // // }
// // // console.table(nameTable);
// // // console.log(nameId);
// /?book grid example
// const grid = [];
// const cells = 64;
// let counter = ["adnan", "0"];
// let row;
// for (let x = 0; x < cells + 1; x++) {
//   if (counter % 8 == 0) {
//     if (row != undefined) {
//       grid.push(row);
//     }
//     row = [];
//   }
//   counter++;
//   let temp = counter;
//   row.push(temp);
// }
// console.table(grid);

// const outerGrid = [];
// let cells = Number(15);
// let counter = 0;
// let rows;

// for (let x = 0; x < cells + 1; x++) {
//   if (counter % 8 == 0) {
//     if (rows != undefined) {
//       outerGrid.push(rows);
//     }
//     rows = [];
//   }
//   counter++;
//   let temp = counter;
//   rows.push(temp);
// }
// console.table(grid);

let houseHoldItems = ["chair ", "table", "sofa"];
for (hitems of houseHoldItems) {
  // console.log("this is starting" + hitems);
  //hitems.push("newchair");
  console.log(hitems);
}

/// 5.6
let numberArray = [];
let counter = 0;
for (let x = 0; x < 10 + 1; x++) {
  numberArray[x] = counter;
  counter++;
}
for (num of numberArray) {
  console.log(num);
}

// // // 1. Find the Product

// // // let n = parseInt(prompt("Enter the size of elements"));
// // // let arr =[];

// // // for(let i =0; i<n; i++){
// // //  arr[i] = parseInt(prompt("Enter the elements" +(i+1)+ ":"));
// // // }
// // // let product = 1;
// // // for( let i =0; i<n ; i++){
// // //     product *= arr[i];
// // // }
// // // console.log("Product of the array", product);

// // //2.  Find the Sum

// // // let m = parseInt(prompt("Enter the size of the array"));
// // // let arr1 = [];

// // // for(let i =0; i<m; i++){
// // //     arr1[i]= parseInt(prompt("Enter the elements" + (i+1)+ ":"));
// // // }

// // // let sum =0;
// // // for(let i =0; i<m; i++){
// // //     sum += arr1[i];
// // // }
// // // console.log("sum of the array" , sum);

// // // 3. Count Occurrences 

// // // let n = parseInt(prompt("Enter the size of the array"));
// // // let A =[];
// // // let K = parseInt(prompt(" enter the value you want to return the count"));
// // // let count =0;
// // // for(let i =0; i<n ; i++){
// // //     A[i] = parseInt(prompt("enter elements" +[i+1] + ":"));
// // //     if(A[i]=== K){
// // //     count++;
// // // }
// // // }
// // // console.log("count of K" , count);


// // // 4. Even Odd 

// // // let n = parseInt(prompt("enter the size of the array:"));
// // // let A =[];
// // // let B =[0, 0];
// // // for(let i =0; i<n; i++){
// // //     A[i] = parseInt(prompt("enter the elements:" + [i+1] + ":"));
// // //      if(A[i]%2=== 0){
// // //         B[0] += A[i];
// // //      }
// // //      else{
// // //         B[1] += A[i];
// // //      }
// // // }
// // // console.log("Array B :" , B)
// // // console.log("Sum of even elemets :" , B[0]);
// // // console.log("Sum of odd elements :" , B[1]);


// // //5. Find whether the number is present or not

// // // let n = parseInt(prompt("Enter the size of the array:"));
// // // let arr= [];

// // // for(let i =0; i<n ; i++){
// // //     arr[i] = parseInt(prompt("Enter the elments" + [i+1] + ":"));
// // // }
// // //     let M = parseInt(prompt("Enter the Number you want to check"));

// // //     if(arr.includes(M)){
// // //         console.log("Yes ",k);

// // //     }
// // //     else{
// // //         console.log("No");
// // //     }

// // // 6.Higher Age


// // // let n =parseInt(prompt("Enter the size of the array"));
// // // let arr =[];
// // // for(let i =0; i<n ; i++){
// // //     arr[i] = parseInt(prompt("Enter the elements of the array" + [i+1] + ":"));
// // // }
// // //  let arr2 = arr.filter(x => x >= 18);
// // // console.log(arr2);

// // // 7. Increment the Array Elements

// // // let n = parseInt(prompt("Enter the size of the array"));
// // // let arr =[];
// // // for(let i =0; i<n ; i++){
// // //     arr[i]= parseInt(prompt("enter the elemnets " +[i+1]+ ":"));
// // // }
// // // let arr1= arr.map(x => x+1);
// // // console.log(arr1);

// // // 8.  Pass or Fail 

// // let n = parseInt(prompt("Enter the size of the array"));
// // let arr =[];
// // for(let i =0; i<n ; i++){
// //     arr[i]= parseInt(prompt("enter the elemnets " +[i+1]+ ":"));
// // }
// // let arr1= arr.every(x => x >=32);

// //  if(arr1){
// //     console.log("Yes");
// //  }
// //  else{
// //     console.log("no");
// //  }

// // 9.Unique Color Shirt 

// let n = parseInt(prompt("Enter the size of the array"));
// let arr =[];
// for(let i =0; i<n ; i++){
//     arr[i]= parseInt(prompt("enter the elemnets " +[i+1]+ ":"));
// }
// let arr1 = arr.filter((x) => 
//     arr.indexOf(x) === arr.lastIndexOf(x));

// console.log(arr1);
// console.log(arr1.length);


//10. Min and Max
// (using For loop)

// let n =parseInt(prompt("Enter the size of the array"));
// let arr =[];

// for(let i =0; i<n; i++){
//     arr[i] = parseInt(prompt("Enter the lements" +[i+1]+ ":"));
// }
// let min =arr[0];
// let max = arr[0];

// for(let i =0; i<n; i++){
//     if(arr[i] < min){
//         min = arr[i];
//     }

//     if(arr[i] > max ){
//         max =arr[i];
//     }
// }
// console.log("minimum elemnet" , min);
// console.log("Maximum elemnt" , max);


// (short method using spred operator ...)

let n =parseInt(prompt("Enter the size of the array"));
let arr =[];

for(let i =0; i<n; i++){
    arr[i] = parseInt(prompt("Enter the lements" +[i+1]+ ":"));
}
let min = Math.min(...arr);
let max = Math.max(...arr);
console.log("Minimum element " , min);
console.log("Maximum elemnet", max);
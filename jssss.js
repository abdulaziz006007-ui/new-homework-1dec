// k va n butun sonlari berilgan (n > 0). k sonini n marta chiqaruvchi 
// programma tuzilsin. 

// let k = 5;
// let n = 3;

// for (let i = 1; i <= n; i++) {
//     console.log(k);
// }

// =================================================================================================
// Bir kg konfetning narxi berilgan (haqiqiy son). 0.1, 0.2, …, 0.9, 1 kg 
// konfetni narxini chiqaruvchi programma tuzilsin.

// let narx = 50000;

// for (let i = 1; i <= 10; i++) {
//     console.log((i / 10) + " kg konfet narxi: " + (narx * i / 10) + " so'm");
// }

// ================================================================================================
// . n butun soni berilgan (n > 0). Quyidagi yig'indini hisoblovchi programma 
// tuzilsin.  
// S = n^2 +(n+1)^2+(n+2)^2 + ... +(2*n)^2 

// let n = 3;
// let S = 0;

// for (let i = n; i <= 2 * n; i++) {
//     S = S + i ** 2;
// }

// console.log(S);
// ================================================================================================
//  N butun soni berilgan. Quyidagi yig'indini chiqaruvchi programma tuzilsin.  
// 1^N+2^(N-1) + ...+ N^1 
// Input: N = 5; 
// 1 ^ 5 + 2 ^ 4 + 3 ^ 3 + 4 ^ 2 + 5 ^ 1 
// Output: 65 

// let n = 5;
// let S = 0;

// for (let i = 1; i <= n; i++) {
//     S = S + i ** (n - i + 1);
// }

// console.log(S);
// ================================================================================================
//  A va B butun soni berilgan (A < B). A va B sonlari orasidagi barcha butun 
// sonlarni chiqaruvchi programma tuzilsin. Bunda har bir son o'zining qiymaticha 
// chiqarilsin. Ya'ni 3 soni 3 marta chiqariladi. 

// let A = 3;
// let B = 6;

// for (let i = A; i <= B; i++) {
//     for (let j = 1; j <= i; j++) {
//         console.log(i);
//     }
// }
// ===============================================================================
// a va b butun sonlari berilgan (a < b). a va b sonlari orasidagi barcha butun 
// sonlarni (a va b ni ham) chiqaruvchi va chiqarilgan sonlar sonini chiqaruvchi 
// programma tuzilsin. (a va b xam chiqarilsin). 

// let a = 3;
// let b = 7;
// let count = 0;

// for (let i = a; i <= b; i++) {
//     console.log(i);
//     count++;
// }

// console.log("Chiqarilgan sonlar soni: " + count);
// ====================================================================================
//  a va b butun sonlari berilgan (a < b). a va b sonlari orasidagi barcha butun 
// sonlarni (a va b dan tashqari) kamayish tartibida chiqaruvchi va chiqarilgan sonlar 
// sonini chiqaruvchi progma tuzilsin.
// let a = 3;
// let b = 8;
// let count = 0;

// for (let i = b - 1; i > a; i--) {
//     console.log(i);
//     count++;
// }

// console.log("Chiqarilgan sonlar soni: " + count);
// ================================================================================
// Bir kg konfetning narxi berilgan (haqiqiy son). 1, 2, 10 kg konfetni narxini 
// chiqaruvchi programma tuzilsin. 
// let narx = 50000;

// for (let i = 1; i <= 10; i++) {
//     console.log(i + " kg konfet narxi: " + narx * i + " so'm");
// }
// ==========================================================================================
//  Bir kg konfetning narxi berilgan (haqiqiy son). 1.2, 1.4, ..., 2 kg konfetni 
// narxini chiqaruvchi programma tuzilsin. 
// let narx = 50000;

// for (let i = 12; i <= 20; i += 2) {
//     console.log((i / 10) + " kg konfet narxi: " + (narx * i / 10) + " so'm");
// }
// ====================================================================================
// a va b butun sonlari berilgan (a < b). a dan b gacha bo'lgan barcha butun 
// sonlar yig'indisini chiqaruvchi programma tuzilsin. 
// let a = 3;
// let b = 7;
// let S = 0;

// for (let i = a; i <= b; i++) {
//     S = S + i;
// }

// console.log(S);
// ===================================================================================================
// a va b butun sonlari berilgan (a < b). a dan b gacha bo'lgan barcha butun 
// sonlar ko'paytmasini chiqaruvchi programma tuzilsin.
// let a = 2;
// let b = 5;
// let P = 1;

// for (let i = a; i <= b; i++) {
//     P = P * i;
// }

// console.log(P);
// =======================================================================================================
// a va b butun sonlari berilgan (a < b). a dan b gacha bo'lgan barcha butun 
// sonlar kvadratlarining yig'indisini chiqaruvchi programma tuzilsin.
// let a = 2;
// let b = 5;
// let S = 0;

// for (let i = a; i <= b; i++) {
//     S += i * i;
// }

// console.log(S);
// ========================================================================================================
//  n butun soni berilgan (n > 0). Quyidagi yig'indini hisoblovchi programma 
// tuzilsin. S=1+1/2+1/3+...+1/n 
// let n = 5;
// let S = 0;

// for (let i = 1; i <= n; i++) {
//     S = S + 1 / i;
// }

// console.log(S);
// =====================================================================================================================
// n butun soni berilgan (n > 0). Quyidagi ko'paytmani hisoblovchi programma 
// tuzilsin. S=1.1*1.2* 1.3*... *n

// let n = 5;
// let S = 1;

// for (let i = 1; i <= n * 10; i++) {
//     S = S * (1 + i / 10);
// }

// console.log(S);
// =======================================================================================================
//  n butun soni berilgan (n > 0). Shu sonning kvadratini quyidagi formula 
// asosida hisoblovchi programma tuzilsin. 
// n^2=1+3+5+... + (2*n-1) 
// Abdulaziz Programmer
// Har bir qo'shiluvchidan keyin natijani ekranga chiqarib boring. Natijda ekranda 1 
// dan n gacha bo'lgan sonlar kvadrati chiqariladi. 

// let n = 5;
// let S = 0;

// for (let i = 1; i <= n; i++) {
//     S = S + (2 * i - 1);
//     console.log(S);
// }
// =============================================================================================================
//  n butun soni va a haqiqiy soni berilgan (n > 0). a ning n - darajasini 
// aniqlovchi programma tuzilsin. 
// a^n=a*a*a...a; 
// let a = 2;
// let n = 5;
// let S = 1;

// for (let i = 1; i <= n; i++) {
//     S = S * a;
// }

// console.log(S);
// ================================================================================================================
// n butun soni va a haqiqiy soni berilgan (n > 0). Bir sikldan foydalanib a 
// ning 1 dan n gacha bo'lgan barcha darajalarini chiqaruvchi programma tuzilsin.
// let a = 2;
// let n = 5;
// let S = 1;

// for (let i = 1; i <= n; i++) {
//     S = S * a;
//     console.log(S);
// }
// =========================================================================================================
//  n butun soni va a haqiqiy soni berilgan (n > 0). Bir sikldan foydalanib 
// quyidagi a ning 1 dan n gacha bo'lgan barcha darajalarini chiqaruvchi va yig'indini 
// hisoblovchi programma tuzilsin.  
// S = 1+a^1+a^2 + a^3 + ... a^n
// let a = 2;
// let n = 5;
// let S = 1;
// let P = 1;

// for (let i = 1; i <= n; i++) {
//     P = P * a;
//     S = S + P;
//     console.log(P);
// }

// console.log("Yig'indi: " + S);
// ========================================================================================================
// n butun soni berilgan (n > 0). Bir sikldan foydalangan holda quyidagi 
// yig'indini hisoblovchi programma tuzilsin. 
// S = 1! + 2! + 3! + ... + n!
// let n = 5;
// let S = 0;
// let P = 1;

// for (let i = 1; i <= n; i++) {
//     P = P * i;
//     S = S + P;
// }

// console.log(S);
// ==================================================================================================
// N va K butun sonlari berilgan. Quyidagi yig'indini chiqaruvchi programma 
// tuzilsin.  
// S = 1^K + 2^K + ... + N^K
// let N = 4;
// let K = 2;
// let S = 0;

// for (let i = 1; i <= N; i++) {
//     S = S + i ** K;
// }

// console.log(S);
// ===============================================================================================
// N butun soni berilgan. Quyidagi yig'indini chiqaruvchi programma tuzilsin.  
// S = 1^1 + 2^2 + … + N^N
// let n = 5;
// let S = 0;

// for (let i = 1; i <= n; i++) {
//     S = S + i ** i;
// }

// console.log(S);
// ==========================================================================================
//  A va B butun soni berilgan (A < B). A va B sonlari orasidagi barcha butun 
// sonlarni chiqaruvchi programma tuzilsin. Bunda A soni 1 marta, (A + 1) soni 2 
// marta chiqariladi va xokazo.
// let A = 3;
// let B = 6;

// for (let i = A; i < B; i++) {
//     for (let j = 1; j <= i - A + 1; j++) {
//         console.log(i);
//     }
// }
// ===============================================================================================
//  Sonning barcha bo’luvchilarini, ularning sonini va yig’indisini chiqaruvchi 
// dastur tuzing.
// let n = 12;
// let count = 0;
// let S = 0;

// for (let i = 1; i <= n; i++) {
//     if (n % i == 0) {
//         console.log(i);
//         count++;
//         S = S + i;
//     }
// }

// console.log("Bo'luvchilar soni: " + count);
// console.log("Bo'luvchilar yig'indisi: " + S);
// ======================================================================================================
//  n butun soni berilgan (n > 1). N sonini tub yoki tub emasligini aniqlovchi 
// programma tuzilsin. 
// let n = 7;
// let count = 0;

// for (let i = 1; i <= n; i++) {
//     if (n % i == 0) {
//         count++;
//     }
// }

// if (count == 2) {
//     console.log("Tub son");
// } else {
//     console.log("Tub son emas");
// }
// ==========================================================================================================
// Sonlarni quyidagi tartibda chiqaruvchi dastur tuzing. N = 5 bo’lganda, 
// 1 
// 1 2 
// 1 2 3 
// 1 2 3 4 
// 1 2 3 4 5 
// let n = 5;

// for (let i = 1; i <= n; i++) {
//     let text = "";

//     for (let j = 1; j <= i; j++) {
//         text = text + j + " ";
//     }

//     console.log(text);
// }
// =======================================================================================================


// Level 2: If/Else & Conditions (Tasks 11–20) 


// Task 11 – Positive, Negative or Zero 

function task11() {
    console.log("");
    console.log("\t\t\t\tTask 11 – Positive, Negative or Zero ");
    
    let num = Number(prompt("Enter number : "));

    if (num > 0) {
        console.log(`The number(${num}) is positive`);
    }
    else if (num == 0) {
        console.log(`The number(${num}) is zero`);
    }
    else if (num < 0) {
        console.log(`The number(${num}) is negative`);
    }
    else{
        console.log("Invalid Input !!");
    }
    console.log("");
}



// Task 12 – Voting Eligibility 

function task12() {
    console.log("");
    console.log("\t\t\t\tTask 12 – Voting Eligibility ");
    
    let age = +prompt("Enter your age : ");
    
    if (age >= 18) {
        console.log("You are eligible 👍");
    }
    else{
        console.log("Not eligible !!");
    }
    console.log("");
}


// Task 13 – Login System 

function task13() {
    let username = "abc";
    let password = "abc123";

    console.log("");
    console.log("\t\t\t\tTask 13 – Login System");

    let userName = prompt("Enter your username : ");
    let userPassword = prompt("Enter your password : ");

    if (userName === username && userPassword === password ) {
        console.log("Login Successful ✅");
    }
    else{
        console.log("Invalid Credentials ❌");
    }
    console.log("");
}


// Task 14 – Grade Calculator 

function task14() {
    console.log("");
    console.log("\t\t\t\tTask 14 – Grade Calculator");

    let percent = prompt("Enter our percentage % :");

    if (percent === null || percent.trim() === "" ) {
        console.log("didnt enter percentage");
        console.log("");
        return;
    }

    if (percent.includes("%")) {
       percent = percent.replace("%" , "");
    }

    percent = Number(percent);

    if (isNaN(percent) || percent <= 0 || percent > 100) {
        console.log("Invalid Input");   
    }
    else if (percent >=90) {
        console.log("Grade : A+");
    }
    else if (percent >=80) {
        console.log("Grade : A");
    }
    else if (percent >=70) {
        console.log("Grade : B");
    }
    else if (percent >=60) {
        console.log("Grade : C");
    }
    else if (percent >=50) {
        console.log("Grade : D");
    }
    else if (percent < 50) {
        console.log("Fail");
    }
    else{
        console.log("Wrong input");
    }
    console.log("");
}


// Task 15 – Largest Number 

function task15() {
    console.log("");
    console.log("\t\t\t\tTask 15 – Largest Number");

    let num1 = prompt("Enter 1st number :");
    let num2 = prompt("Enter 2st number :");
    let num3 = prompt("Enter 3st number :");

    if ((num1,num2,num3) === null || (num1,num2,num3).trim === "" ) {
        console.log("didnt enter number");
        console.log("");
        return;
    }

    num1 = Number(num1);
    num2 = Number(num2);
    num3 = Number(num3);

    if (num1 > num2 && num1 > num3) {
        console.log(`1st Number(${num1}) is largest number💪`);
    }
    else if (num2 > num1 && num2 > num3) {
        console.log(`2st Number(${num2}) is largest number💪`);
    }
    else if (num3 > num2 && num3 > num1) {
        console.log(`3st Number(${num3}) is largest number💪`);
    }
    else if (num1 === num2 === num3) {
        console.log("All are equal 😊");
    }
    else{
        console.log("Wrong Input");
    }
    console.log("");
}


// Task 16 – Temperature Checker 

function task16() {
    console.log("");
    console.log("\t\t\t\tTask 16 – Temperature Checker ");

    let temp = prompt("Enter temperature : ");

    if (temp === null || temp.trim() === "" ) {
        console.log("didnt enter temperature");
        console.log("");
        return;
    }

    temp = Number(temp);

    if (temp > 40) {
        console.log("Very Hot ");
    }
    else if (temp >=30) {
        console.log("Hot");
    }
    else if (temp >=20) {
        console.log("Normal");
    }
    else if (temp < 20) {
        console.log("Cold");
    }
    else{
        console.log("Wrong Input");
    }
    console.log("");

}


// Task 17 – Discount Calculator 

function task17() {
    console.log("");
    console.log("\t\t\t\tTask 17 – Discount Calculator  ");

    let amount = prompt("Enter your Shopping amount :");

    if (amount === null || amount.trim() === "" ) {
        console.log("didnt enter amount");
        console.log("");
        return;
    }

    let final = Number(amount);

    if(isNaN(amount) || amount < 0 ){
        console.log("Invalid input");
    }
    else if (final >= 5000) {
        final = amount - (amount * (20/100));

        console.log("Shopping Amount : " + amount);
        console.log("After Discount(20%) : " + final );
    }
    else if (final >= 3000) {
        final = amount - (amount * (10/100));

        console.log("Shopping Amount : " + amount);
        console.log("After Discount(10%) : " + final );
    }
    else{

        console.log("Shopping Amount : " + amount);
        console.log("No Discount");
    }
    console.log("");
}


// Task 18 – Traffic Signal 

function task18() {
    console.log("");
    console.log("\t\t\t\tTask 18 – Traffic Signal  ");

    let color = prompt("Enter traffic light color : ");

    if (color === null || color.trim() === "" ) {
        console.log("didnt enter color");
        console.log("");
        return;
    }

    color = color.toUpperCase();

    if (color === "RED") {
        console.log("Stop 🔴");
    }
    else if (color === "YELLOW") {
        console.log("Ready 🟡");
    }
    else if (color === "GREEN") {
        console.log("Go 🟢");
    }
    else{
        console.log("Invalid Signal ⚠️");
    }
    console.log("");
}


// Task 19 – Number Guessing 

function task19() {
    let num = 111;

    console.log("");
    console.log("\t\t\t\tTask 19 – Number Guessing  ");

    let guessNum = prompt("Guess the number : ");

    if (guessNum === null || guessNum.trim() === "" ) {
        console.log("didnt enter number");
        console.log("");
        return;
    }

    guessNum = Number(guessNum);

    if (guessNum === num) {
        console.log("Congratulations");
    }
    else if (guessNum < num) {
        console.log("Too Low");
    }
    else if (guessNum > num) {
        console.log("Too High");
    }
    else {
        console.log("Invalid input");
    }
    console.log("");
}


// Task 20 – Electricity Bill Calculator 

function task20() {
    console.log("");
    console.log("\t\t\t\tTask 20 – Electricity Bill Calculator ");

    let input = prompt("Enter your Units :");

    if (input === null || input.trim() === "" ) {
        console.log("didnt enter units");
        console.log("");
        return ;
    }

    input = Number(input);

    let amount = 0;

    if(isNaN(input) || input < 0 ){
        console.log("Invalid input");
        input = 0;
    }
    else if (input <=100) {
        amount = input * 10;
    }
    else if (input <=200) {
        amount = (100 * 10) + ((input - 100) * 15);
    }
    else{
        amount = (100 * 10) + (100 * 15) + ((input-200) * 20);
    }

    console.log(`Units : ${input}`);
    console.log(`Bill : ${amount}`);

    console.log("");
}
















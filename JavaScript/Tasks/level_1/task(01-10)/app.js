

// Task 01 – Personal Introduction 

function task01() {
    let name = "Asad";
    let age = 81;   
    let city = "Karachi" 

    console.log("");
    console.log("\t\t\t-----Task 01 - Personal Introduction-----");
    console.log(name);
    console.log(age);
    console.log(city);
    console.log("");
}


// Task 02 – String Concatenation 

function task02() {
    let first_Name = "Asad";
    let last_Name = "Shafique";
    let city = "Karachi";
    let country = "Pakistan";

    console.log("");
    console.log("\t\t\t-----Task 02 – String Concatenation-----");
    console.log(first_Name + " " + last_Name);
    console.log(city + "," + country);   
    console.log("");
}


// Task 03 – String Length 

function task03() {
    let quote = "Never Stop Learning...";

    console.log("");
    console.log("\t\t\t-----Task 03 – String Length-----");
    console.log(`Quote : ${quote}`);
    console.log("Tolal Characters : " + quote.length);
    console.log("");
}


// Task 04 – Uppercase & Lowercase 

function task04() {
    let name = "Asad"
    
    console.log("");
    console.log("\t\t\t-----Task 04 – Uppercase & Lowercase-----");
    console.log("Lowercase :" , name.toLowerCase());
    console.log("Uppercase :" , name.toUpperCase());
    console.log("");
}


// Task 05 – Replace Text 

function task05() {
    let old_sentence = "Making something out of something...";
    let new_senctence = old_sentence.replace("something..." , "nothing...")

    console.log("");
    console.log("\t\t\t-----Task 05 – Replace Text-----");
    console.log("Old Sentence : " + old_sentence);
    console.log("New Sentence : " + new_senctence);
    console.log("");
}


// Task 06 – Simple Calculator 

function task06() {
    let num1 = 5 ; 
    let num2 = 3;

    console.log("");
    console.log("\t\t\t-----Task 06 – Simple Calculator -----");
    console.log("Addition(5 + 3) : " , num1 + num2);
    console.log("Subtraction(5 - 3) : " , num1 - num2);
    console.log("Multiplication(5 * 3) : " , num1 * num2);
    console.log("Division(5 / 3) : " , num1 / num2);
    console.log("");
}


// Task 07 – User Input 

function task07() {
    let name = prompt("Enter your name : ");
    let age = +prompt("Enter your age : ");

    console.log("");
    console.log("\t\t\t-----Task 07 – User Input -----");
    console.log("Welcome " + name);
    console.log("");
}


// Task 08 – Age Calculator 

function task08() {
    let b_year = +prompt("Enter your birth year : ");
    let c_year = +prompt("Enter current year : ");

    console.log("");
    console.log("\t\t\t-----Task 08 – Age Calculator -----");
    console.log("Your Age : " , c_year - b_year);
    console.log("");
}


// Task 09 – Even & Odd 

function task09() {
    let num = 5;

    console.log("");
    console.log("\t\t\t-----Task 09 – Even & Odd-----");
    
    if (num % 2 == 0) {
        console.log(`The number(${num}) is even`);
    }
    else{
        console.log(`The number(${num}) is odd`);
    }

    console.log("");
}


// Task 10 – Marks Percentage 

function task10() {
    let maths = +prompt("Enter your Maths marks :");
    let english = +prompt("Enter your English marks :");
    let chemistry = +prompt("Enter your Chemistry marks :");
    let physics = +prompt("Enter your Physics marks :");
    let computer = +prompt("Enter your Computer marks :");
    
    let total = maths + english + chemistry + physics + computer ;

    console.log("");
    console.log("\t\t\t-----Task 10 – Marks Percentage -----");
    console.log("Total Marks : " + total);
    console.log("Percentage : " , (total /500)*100);
    console.log("");
}







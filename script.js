///////////////-----CHP 1 ALERT----------------

////--------Q1
//alert('Welcome to my website Dear User!');

////-------Q2
//alert('Error! Please enter a valid password');

////-------Q3
//alert('Welcome to JS Land...\n Happy Coding!');

////-------Q4
//alert('Welcome to JS Land...');
//alert('Happy Coding! \n Prevent this page from creatig additional dialogs');

////--------Q5
//console.log("Hello...i can run JS through my web browser's console" );

///---------Q6
// I done this question in Assignment 1 (Weather)
//alert("Welcome to the Seasons Explorer! 🌸☀️🍂❄️");

////--------Q7
// Part a,b,c,d done in HTML



///////////////-----CHP 2 VARIABLES FOR STRINGS----------------

////----------Q1
//var username;

////----------Q2
//var myName = "RIDA FATIMA";

////----------Q3
//part
// a......var message;
// b......message = "HELLO WORLD!";
//c.......alert(message);

////----------Q4
//let username = 'RIDA FATIMA';
//let age = '16';
//let course = 'Modern Web and Application Deveploment';
//alert(username);alert(age);alert(course);

////----------Q5
//let food = 'PIZZA\nPIZZ\nPIZ\nPI\nP';
//alert(food);

////----------Q6
//var email = "ridafatima.pk28@gmail.com";
//alert("My email address is " + email);

////----------Q7
//let book = ' “A smarter way to learn JavaScript”. ';
//alert('I am trying to learn from the book'+ book);

////----------Q8
//document.write("Yah! I can write HTML content through JavaScript");

////----------Q9
//var design = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
//alert(design);
//document.write(design);



///////////////-----CHP 3 VARIABLES FOR NUMBERS----------------

////----------Q1
//let age = 'I am 16 years old';
//alert(age);

////----------Q2
//var visitCount = 14;
//alert("You have visited this site " + visitCount + " times");

////----------Q3
//let birthYear = 2010;
//document.write("My birth year is " + birthYear +"<br/> Data type of my declared variable is number");

////----------Q4
// a. Visitor's name
//var visitorName = "John Doe";
// b. Product title
//var productTitle = "T-shirt";
// c. Quantity
//var quantity = 5;
//document.write(visitorName + " ordered " + quantity + " " + productTitle + "(s) on XYZ Clothing store");



///////////////-----CHP 4 VARIABLE NAMES: LEGAL & ILLEGAL----------------

////----------Q1
//var name, age, city;

////////----------Q2
//// 5 Legal Variable Names:
//var myName;
//var user_age;
//var $price;
//var student1;
//var totalMarks;
///// 5 Illegal Variable Names:
// var 1student;      
// var my-name;       
// var user name;     
// var @email;        
// var var;  

////----------Q3
// Answers write in b tag
/*document.write(`
   --(a)-- <h1>Rules for naming JS variables</h1>
   --(b)--  Variable names can only contain <b>letters</b>, <b>numbers</b>, <b>$</b> and <b>_</b>. For example $my_1stVariable <br>
    --(c)--  Variables must begin with a <b>letter</b>, <b>$</b> or <b>_</b>. For example $name, _name or name <br>
     --(d)-- Variable names are case <b>sensitive</b> <br>
     --(e)-- Variable names should not be JS <b>keywords</b>
`);*/



///////////////-----CHP 5 MATH EXPRESSIONS----------------
////----------Q1
///FOR ADDITION
//var num1 = 3;
//var num2 = 5;
//var sum = num1 + num2;
//document.write("Sum of " + num1 + " and " + num2 + " is " + sum );

////----------Q2
///FOR SUBTRACTION
//var num1 = 3;
//var num2 = 5;
//var sum = num1 - num2;
//document.write("Sum of " + num1 + " and " + num2 + " is " + sum );

///FOR Multiplication
//var num1 = 3;
//var num2 = 5;
//var sum = num1 * num2;
//document.write("Sum of " + num1 + " and " + num2 + " is " + sum );

///FOR DIVISION
//var num1 = 3;
//var num2 = 5;
//var sum = num1 / num2;
//document.write("Sum of " + num1 + " and " + num2 + " is " + sum );

///FOR Modulus
//var num1 = 3;
//var num2 = 5;
//var sum = num1 % num2;
//document.write("Sum of " + num1 + " and " + num2 + " is " + sum );

////----------Q3
// --(a)--  var num;
//--(b)-- document.write("Value after variable declaration is: " + num );
//--(c)-- num = 5;
//--(d)--document.write("<p>Initial value: " + num );
//--(e)--num++;
//--(f)--document.write("Value after increment is: " + num);
//--(g)--num = num + 7;
//--(h)--document.write("<p>Value after addition is: " + num + "</p>");
//--(i)--num--;
//--(j)--document.write("<p>Value after decrement is: " + num + "</p>");
//--(k)--num = num % 3;
//--(l)--document.write("The remainder is : " + num);

////----------Q4
// let ticket-price = 600;
// ticket-price = ticket-price * 5;
// document.write("Total cost to buy 5 tickets to a movie is" + ticket-price + "KPR");

////----------Q5
// var num = 4;
// document.write("<h3>Table of " + num + "</h3>");

// document.write("<p>" + num + " x 1 = " + (num * 1) + "</p>");
// document.write("<p>" + num + " x 2 = " + (num * 2) + "</p>");
// document.write("<p>" + num + " x 3 = " + (num * 3) + "</p>");
// document.write("<p>" + num + " x 4 = " + (num * 4) + "</p>");
// document.write("<p>" + num + " x 5 = " + (num * 5) + "</p>");
// document.write("<p>" + num + " x 6 = " + (num * 6) + "</p>");
// document.write("<p>" + num + " x 7 = " + (num * 7) + "</p>");
// document.write("<p>" + num + " x 8 = " + (num * 8) + "</p>");
// document.write("<p>" + num + " x 9 = " + (num * 9) + "</p>");
// document.write("<p>" + num + " x 10 = " + (num * 10) + "</p>");

////----------Q6
// let Celsius = 25;
// convert_Fahrenheit = (Celsius * 9 / 5) + 32;
// document.write(Celsius +" <sup>o</sup>C is "+ convert_Fahrenheit + " <sup>o</sup>F");
// let Fahrenheit = 70;
// convert_Celsius = (Fahrenheit - 32) * 5 / 9;
// document.write(Fahrenheit +" <sup>o</sup>F is "+ convert_Celsius + " <sup>o</sup>C");

////----------Q7
// let Price_item1 = 650;
// let Price_item2 = 100;
// let Quantity_item1 = 3;
// let Quantity_item2 = 7;
// let Shipping_charges = 100;
// let totalCost = (Price_item1*Quantity_item1) + (Price_item2*Quantity_item2) + Shipping_charges;
// document.write(`<h1> Shopping Cart </h1> <p> Price of item 1 is ${Price_item1} <br>   Quantity of item 1 is ${Quantity_item1} <br>  Price of item 2 is ${Price_item2} <br>   Quantity of item 2 is ${Quantity_item2} <br> Shipping charges ${Shipping_charges}<p>Total cost of your order is ${totalCost}</p>`)

////----------Q8
// let totalMarks = 980;
// let obtainedMarks = 804;
// let percentage = (obtainedMarks/totalMarks)*100;
// document.write(`<h1>Marks Sheet</h1> <p> Total marks: ${totalMarks} <br> Marks Obtained: ${obtainedMarks} <br> Percentage: ${percentage}</p>`)

////----------Q9
//let totalPKR = (10 * 104.80) + (25 * 28);
//document.write(` <h1>Currency in PKR</h1> <p>Total Currency in PKR: ${totalPKR}</p> `);

////----------Q10
//let num = 8;
//let result = ((num + 5) * 10) / 2;
//document.write(`<p>Final Result is: ${result}</p>`);

////----------Q11
// a. 
//let currentYear = 2026;
// b. 
//let birthYear = 2010;
// c.
//let age1 = currentYear - birthYear;
//let age2 = age1 - 1;
// document.write(`
//     <h1>Age Calculator</h1>
//     <p>Current Year: ${currentYear}</p>
//     <p>Birth Year: ${birthYear}</p>
//     <p>They are either ${age2} or ${age1} years old</p>
// `);

////----------Q12
// a.
// let radius = 20;
// let pi = 3.142;
//b. 
// let circumference = 2 * pi * radius;
//c. 
// let area = pi * radius * radius;
// document.write(`
//     <h1>The Geometrizer</h1>
//     <p>Radius of a circle: ${radius}</p>
//     <p>The circumference is ${circumference}</p>
//     <p>The area is ${area}</p>
// `);

////----------Q13
// a.
// let favoriteSnack = "chocolate chip";
// b.
// let currentAge = 15;
// c.
// let maxAge = 65;
// d.
// let amountPerDay = 3;
// e.
// let totalNeeded = (maxAge - currentAge) * amountPerDay;
// document.write(`
//     <h1>The Lifetime Supply Calculator</h1>
//     <p>Favourite Snack: ${favoriteSnack}</p>
//     <p>Current age: ${currentAge}</p>
//     <p>Estimated Maximum Age: ${maxAge}</p>
//     <p>Amount of snacks per day: ${amountPerDay}</p>
//     <p>You will need ${totalNeeded} ${favoriteSnack} to last you until the ripe old age of ${maxAge}</p>
// `);



///////////////-----CHP 6 to 9 MATH EXPRESSIONS----------------

////----------Q1
// let a = 10;
// document.write(`
//     <p>Result:</p> <p>The value of a is: ${a}</p>  <hr>
//     <p>The value of ++a is: ${++a}</p> <p>Now the value of a is: ${a}</p> <br>
//     <p>The value of a++ is: ${a++}</p> <p>Now the value of a is: ${a}</p> <br>
//     <p>The value of --a is: ${--a}</p> <p>Now the value of a is: ${a}</p> <br>
//     <p>The value of a-- is: ${a--}</p> <p>Now the value of a is: ${a}</p>
// `);

////----------Q2
// var a = 2, b = 1;
// var result = --a - --b + ++b + b--;
// document.write(`
//     <p>a is ${a}</p>  <p>b is ${b}</p>  <p>result is ${result}</p>
// `);

////----------Q3
// let userName = prompt("Enter your name:");
// alert("Hello " + userName + "! Welcome to our website.");

////----------Q4
// let num = +prompt("Enter a number for multiplication table:", 5) || 5;
// document.write(`
//     <h3>Table of ${num}</h3>
//     <p>${num} x 1 = ${num * 1}</p>
//     <p>${num} x 2 = ${num * 2}</p>
//     <p>${num} x 3 = ${num * 3}</p>
//     <p>${num} x 4 = ${num * 4}</p>
//     <p>${num} x 5 = ${num * 5}</p>
//     <p>${num} x 6 = ${num * 6}</p>
//     <p>${num} x 7 = ${num * 7}</p>
//     <p>${num} x 8 = ${num * 8}</p>
//     <p>${num} x 9 = ${num * 9}</p>
//     <p>${num} x 10 = ${num * 10}</p>
// `);

////----------Q5
// a. 
// let sub1 = prompt("Enter first subject name:");
// let sub2 = prompt("Enter second subject name:");
// let sub3 = prompt("Enter third subject name:");
// b. 
// let totalMarksPerSub = 100;
// let grandTotalMarks = totalMarksPerSub * 3;
// c & d. 
// let marks1 = +prompt("Enter obtained marks for " + sub1 + ":");
// let marks2 = +prompt("Enter obtained marks for " + sub2 + ":");
// let marks3 = +prompt("Enter obtained marks for " + sub3 + ":");
// e. 
// let totalObtained = marks1 + marks2 + marks3;
// let per1 = (marks1 / totalMarksPerSub) * 100;
// let per2 = (marks2 / totalMarksPerSub) * 100;
// let per3 = (marks3 / totalMarksPerSub) * 100;
// let totalPercentage = (totalObtained / grandTotalMarks) * 100;
// document.write(`
//     <table border="1" cellpadding="8" cellspacing="0">
//         <tr>
//             <th>Subject</th>
//             <th>Total Marks</th>
//             <th>Obtained Marks</th>
//             <th>Percentage</th>
//         </tr>
//         <tr>
//             <td>${sub1}</td>
//             <td>${totalMarksPerSub}</td>
//             <td>${marks1}</td>
//             <td>${per1}%</td>
//         </tr>
//         <tr>
//             <td>${sub2}</td>
//             <td>${totalMarksPerSub}</td>
//             <td>${marks2}</td>
//             <td>${per2}%</td>
//         </tr>
//         <tr>
//             <td>${sub3}</td>
//             <td>${totalMarksPerSub}</td>
//             <td>${marks3}</td>
//             <td>${per3}%</td>
//         </tr>
//         <tr>
//             <th>Total</th>
//             <th>${grandTotalMarks}</th>
//             <th>${totalObtained}</th>
//             <th>${totalPercentage}%</th>
//         </tr>
//     </table>
// `);



///////////////-----CHP 9 to 11 USER INPUT & CONDITIONAL STATEMENT----------------
////----------Q1
// let city = prompt("Enter your city name:").toLowerCase();
// if (city === "karachi") {
//     alert("Welcome to city of lights");
// }

////----------Q2
// let gender = prompt("Enter your gender:").toLowerCase();
// if (gender === "male") {
//     alert("Good Morning Sir.");
// } else if (gender === "female") {
//     alert("Good Morning Ma'am.");
// } else {
//     alert("Invalid input! Please enter male or female.");
// }

////----------Q3
// let signalColor = prompt("Enter traffic signal color:").toLowerCase();
// if (signalColor === "red") {
//     alert("Must Stop");
// } else if (signalColor === "yellow") {
//     alert("Ready to move");
// } else if (signalColor === "green") {
//     alert("Move now");
// } else {
//     alert("Invalid signal color! Please enter Red, Yellow, or Green.");
// }

////----------Q4
// let fuel = +prompt("Enter remaining fuel in your car (in litres):");
// if (fuel < 0.25) {
//     alert("Please refill the fuel in your car");
// }

////----------Q5
// Part a
//var a = 4;
//if (++a === 5) {
//    alert("given condition for variable a is true");}
// Part b
// var b = 82;
// if (b++ === 83) {
//     alert("given condition for variable b is true");}
// Part c
// var c = 12;
// if (c++ === 13) {
//     alert("condition 1 is true");}
// if (c === 13) {
//     alert("condition 2 is true");}
// if (++c < 14) {
//     alert("condition 3 is true");}
// if (c === 14) {
//     alert("condition 4 is true");}
// Part d
// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost) {
//     alert("The cost equals");}
// Part e
// if (true) {
//     alert("True");}
// if (false) {
//     alert("False");}
// Part f
// if ("car" < "cat") {
//     alert("car is smaller than cat");}

////----------Q6
// 1. 
// let sub1 = +prompt("Enter marks obtained in Subject 1:");
// let sub2 = +prompt("Enter marks obtained in Subject 2:");
// let sub3 = +prompt("Enter marks obtained in Subject 3:");
// let totalMarks = +prompt("Enter Total Marks:");
// 2. 
// let marksObtained = sub1 + sub2 + sub3;
// let percentage = (marksObtained / totalMarks) * 100;
// 3. 
// let grade, remarks;
// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// } else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// } else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// } else {
//     grade = "Fail";
//     remarks = "Sorry";
// }
// 4. 
// document.write(`
//     <h1>Marks Sheet</h1>
//     <p>Total marks : ${totalMarks}</p>
//     <p>Marks obtained : ${marksObtained}</p>
//     <p>Percentage : ${percentage.toFixed(0)}%</p>
//     <p>Grade : ${grade}</p>
//     <p>Remarks : ${remarks}</p> `);

////----------Q7
// let secretNumber = 7;
// let userGuess = +prompt("Guess the secret number (between 1 and 10):");
// if (userGuess === secretNumber) {
//     alert("Bingo! Correct answer");
// } else if (userGuess + 1 === secretNumber) {
//     alert("Close enough to the correct answer");
// } else {
//     alert("Wrong guess! Try again.");
// }

////----------Q8
// let num = +prompt("Enter a number to check if it is divisible by 3:");
// if (num % 3 === 0) {
//     alert(num + " is divisible by 3");
// } else {
//     alert(num + " is not divisible by 3");
// }

////----------Q9
// let num = +prompt("Enter a number to check if it is Even or Odd:");
// if (num % 2 === 0) {
//     alert(num + " is an Even number");
// } else {
//     alert(num + " is an Odd number"); }

////----------Q10
// let temp = +prompt("Enter the current temperature:");
// if (temp > 40) {
//     alert("It is too hot outside.");
// } else if (temp > 30 && temp <= 40) {
//     alert("The Weather today is Normal.");
// } else if (temp > 20 && temp <= 30) {
//     alert("Today’s Weather is cool.");
// } else if (temp > 10 && temp <= 20) {
//     alert("OMG! Today’s weather is so Cool.");
// } else {
//     alert("It is freezing cold outside!");
// }

////----------Q11
// a. 
// let num1 = +prompt("Enter first number:");
// b. 
// let num2 = +prompt("Enter second number:");
// c. 
// let operation = prompt("Enter operation (+, -, *, /, %):");
// if (operation === "+") {
//     alert(num1 + " + " + num2 + " = " + (num1 + num2));
// } else if (operation === "-") {
//     alert(num1 + " - " + num2 + " = " + (num1 - num2));
// } else if (operation === "*") {
//     alert(num1 + " * " + num2 + " = " + (num1 * num2));
// } else if (operation === "/") {
//     alert(num1 + " / " + num2 + " = " + (num1 / num2));
// } else if (operation === "%") {
//     alert(num1 + " % " + num2 + " = " + (num1 % num2));
// } else {
//     alert("Invalid operation! Please enter +, -, *, /, or %.");
// }



///////////////-----CHP 12 to 13  IF…ELSE & ELSE IF STATEMENT, TESTING SET OF CONDITIONS ----------------

////----------Q1
// let character = prompt("Enter a single character (number or letter):");
// let code = character.charCodeAt(0);
// if (code >= 48 && code <= 57) {
//     alert("It is a Number.");
// } else if (code >= 65 && code <= 90) {
//     alert("It is an Uppercase Letter.");
// } else if (code >= 97 && code <= 122) {
//     alert("It is a Lowercase Letter.");
// } else {
//     alert("It is a special character or symbol.");
// }

////----------Q2
// let num1 = +prompt("Enter first integer:");
// let num2 = +prompt("Enter second integer:");
// if (num1 > num2) {
//     alert(num1 + " is larger.");
// } else if (num2 > num1) {
//     alert(num2 + " is larger.");
// } else {
//     alert("Both numbers are equal.");
// }

////----------Q3
// let num = +prompt("Enter a number:");
// if (num > 0) {
//     alert("The number is Positive.");
// } else if (num < 0) {
//     alert("The number is Negative.");
// } else {
//     alert("The number is Zero.");
// }

////----------Q4
// let char = prompt("Enter a single alphabet:").toLowerCase();
// if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
//     alert("True");
// } else {
//     alert("False");
// }

////----------Q5
// let correctPassword = "mypassword123";
// let userPassword = prompt("Enter your password:");
// if (userPassword === "" || userPassword === null) {
//     alert("Please enter your password");
// } else if (userPassword === correctPassword) {
//     alert("Correct! The password is right");
// } else {
//     alert("Incorrect password");
// }

////----------Q6
// var greeting;
// var hour = 13;
// if (hour < 18) {
//     greeting = "Good day";
// } else {
//     greeting = "Good evening";
// }
// alert(greeting);

////----------Q7
// let time = +prompt("Enter time:");
// if (time >= 0 && time < 1200) {
//     alert("Good morning!");
// } else if (time >= 1200 && time < 1700) {
//     alert("Good afternoon!");
// } else if (time >= 1700 && time < 2100) {
//     alert("Good evening!");
// } else if (time >= 2100 && time <= 2359) {
//     alert("Good night!");
// } else {
//     alert("Invalid time!");
// }



///////////////-----CHP 14 to 16  Arrays ////////----------------

////----------Q1
// let studentNames = [];

////----------Q2
// let studentNamesObj = new Array();

////----------Q3
// let stringsArray = ["Rida", "Fatima", "Ushna", "Saba"];

////----------Q4
// let numbersArray =[1,2,3,4,5];

////----------Q5
// let booleanArray = [true, false];

////----------Q6
// let mixedArray = ["Karachi", 100, true, 3.14];

////----------Q7
// let qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
// document.write(`
//     <h3>Qualifications:</h3>
//     <p>1) ${qualifications[0]}</p>
//     <p>2) ${qualifications[1]}</p>
//     <p>3) ${qualifications[2]}</p>
//     <p>4) ${qualifications[3]}</p>
//     <p>5) ${qualifications[4]}</p>
//     <p>6) ${qualifications[5]}</p>
//     <p>7) ${qualifications[6]}</p>
//     <p>8) ${qualifications[7]}</p>
// `);

////----------Q8
// let students = ["Michael", "John", "Tony"];
// let scores =[320,230,480];
// let totalMarks = 500;

// document.write(`
//     <p>Score of ${students[0]} is ${scores[0]}. Percentage: ${(scores[0] / totalMarks) * 100}%</p>
//     <p>Score of ${students[1]} is ${scores[1]}. Percentage: ${(scores[1] / totalMarks) * 100}%</p>
//     <p>Score of ${students[2]} is ${scores[2]}. Percentage: ${(scores[2] / totalMarks) * 100}%</p>
// `);

////----------Q9
// let colors = ["Red", "Green", "Blue"];
// document.write(`<p><b>Initial Colors:</b> ${colors}</p>`);

// a. Add color to the beginning
// let colorStart = prompt("Enter a color to add to the beginning:");
// colors.unshift(colorStart);
// document.write(`<p><b>a. After adding to beginning:</b> ${colors}</p>`);

// b. Add color to the end 
// let colorEnd = prompt("Enter a color to add to the end:");
// colors.push(colorEnd);
// document.write(`<p><b>b. After adding to end:</b> ${colors}</p>`);

// c. Add two more colors to the beginning 
// colors.unshift("Purple", "Orange");
// document.write(`<p><b> After adding two more colors to beginning:</b> ${colors}</p>`);

// d. Delete the first color 
// colors.shift();
// document.write(`<p><b> After deleting first color:</b> ${colors}</p>`);

// e. Delete the last color
// colors.pop();
// document.write(`<p><b> After deleting last color:</b> ${colors}</p>`);

// f. Add color at user-defined index
// let addIndex = +prompt("At which index do you want to add a color?");
// let addColorName = prompt("Enter the color name to add:");
// colors.splice(addIndex, 0, addColorName);
// document.write(`<p><b>f. After adding color at index ${addIndex}:</b> ${colors}</p>`);

// g. Delete colors from user-defined index
// let delIndex = +prompt("At which index do you want to delete color(s)?");
// let delCount = +prompt("How many colors do you want to delete?");
// colors.splice(delIndex, delCount);
// document.write(`<p><b>g. After deleting ${delCount} color(s) from index ${delIndex}:</b> ${colors}</p>`);

////----------Q10
// let studentScores =[320,230,480,120];
// document.write(`<p>Scores of Students : ${studentScores}</p>`);
// studentScores.sort(function(a, b) {
//     return a - b;
// });
// document.write(`<p>Ordered Scores of Students : ${studentScores}</p>`);

////----------Q11
// let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
// let selectedCities = cities.slice(2, 5);
// document.write(`
//     <p><b>Cities list:</b><br>${cities}</p>
//     <p><b>Selected cities list:</b><br>${selectedCities}</p>
// `);

////----------Q12
// var arr = ["This ", " is ", " my ", " cat"];
// var joinedString = arr.join("");
// document.write(`
//     <p><b>Array:</b><br>${arr}</p>
//     <p><b>String:</b><br>${joinedString}</p>
// `);

////----------Q13
// 1.
// let devices = [];
// 2.
// devices.push("keyboard");
// devices.push("mouse");
// devices.push("printer");
// devices.push("monitor");
// document.write(`<p><b>Devices:</b><br>${devices}</p>`);
// 3. 
// document.write(`
//     <p>Out:<br>${devices.shift()}</p>
//     <p>Out:<br>${devices.shift()}</p>
//     <p>Out:<br>${devices.shift()}</p>
//     <p>Out:<br>${devices.shift()}</p>
// `);

////----------Q14
// 1.
// let devices = [];
// 2. 
// devices.push("keyboard");
// devices.push("mouse");
// devices.push("printer");
// devices.push("monitor");
// document.write(`<p><b>Devices:</b><br>${devices}</p>`);
// 3.
// document.write(`
//     <p>Out:<br>${devices.pop()}</p>
//     <p>Out:<br>${devices.pop()}</p>
//     <p>Out:<br>${devices.pop()}</p>
//     <p>Out:<br>${devices.pop()}</p>
// `);

////----------Q15
// let manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
// document.write(`
//    <h1>Choose your Phone Brand:</h1>
//     <select>
//         <option>${manufacturers[0]}</option>
//         <option>${manufacturers[1]}</option>
//         <option>${manufacturers[2]}</option>
//         <option>${manufacturers[3]}</option>
//         <option>${manufacturers[4]}</option>
//         <option>${manufacturers[5]}</option>
//     </select>
// `);



///////////////-----CHP 14 to 16  Arrays And Loop ////////----------------
////----------Q1
let multiArray = [[], [], []];

////----------Q2
// let matrix = [
//     [ 0, 1, 2, 3 ],
//     [ 1, 0, 1, 2 ],
//     [ 2, 1, 0, 1 ]
// ];
// for (let i = 0; i < matrix.length; i++) {
//     document.write(`<p>${matrix[i].join(" ")}</p>`);
// }

////----------Q3
// for (let i = 1; i <= 10; i++) {
//     document.write(`<p>${i}</p>`);
// }

////----------Q4
// let tableNum = +prompt("Enter a number to show its multiplication table:");
// let tableLength = +prompt("Enter length multiplication table:");
// document.write(`<h3>Multiplication table of ${tableNum}</h3>`);
// for (let i = 1; i <= tableLength; i++) {
//     document.write(`<p>${tableNum} x ${i} = ${tableNum * i}</p>`);
// }

////----------Q5
// let fruits = ["apple", "banana", "mango", "orange", "strawberry"];
// for (let i = 0; i < fruits.length; i++) {
//     document.write(`<p>${fruits[i]}</p> `);
// }
// for (let i = 0; i < fruits.length; i++) {
//     document.write(`<p>Element at index ${i} is ${fruits[i]}</p>`);
// }

////----------Q6
// a. Counting: 1 to 15
// document.write("<h3>Counting:</h3>");
// for (let i = 1; i <= 15; i++) {
//     document.write(i + ", ");
// }

// b. Reverse counting: 10 to 1
// document.write("<h3>Reverse counting:</h3>");
// for (let i = 10; i >= 1; i--) {
//     document.write(i + ", ");
// }

// c. Even: 0 to 20
// document.write("<h3>Even:</h3>");
// for (let i = 0; i <= 20; i += 2) {
//     document.write(i + ", ");
// }

// d. Odd: 1 to 19
// document.write("<h3>Odd:</h3>");
// for (let i = 1; i <= 19; i += 2) {
//     document.write(i + ", ");
// }

// e. Series: 2k to 20k
// document.write("<h3>Series:</h3>");
// for (let i = 2; i <= 20; i += 2) {
//     document.write(i + "k, ");
// }

////----------Q7
// let items = ["cake", "apple pie", "cookie", "chips", "patties"];
// let userSearch = prompt("Welcome to ABC Bakery. What do you want to order?").toLowerCase();
// let isFound = false;

// for (let i = 0; i < items.length; i++) {
//     if (items[i] === userSearch) {
//         alert(`${userSearch} is available at index ${i} in our bakery.`);
//         isFound = true;
//         break;
//     }
// }

// if (!isFound) {
//     alert(`We are sorry. ${userSearch} is not available in our bakery.`);
// }

////----------Q8
// let Array = [ 24, 53, 78, 91, 12 ];
// let largest = Array[0];

// for (let i = 1; i < Array.length; i++) {
//     if (Array[i] > largest) {
//         largest = Array[i];
//     }
// }

// document.write(`<p>Array items: ${Array}</p>`);
// document.write(`<p>The largest number is ${largest}</p>`);

////----------Q9
// let Array = [ 24, 53, 78, 91, 12 ];
// let smallest = Array[0];

// for (let i = 1; i < Array.length; i++) {
//     if (Array[i] < smallest) {
//         smallest = Array[i];
//     }
// }

// document.write(`<p>Array items: ${Array}</p>`);
// document.write(`<p>The smallest number is ${smallest}</p>`);

////----------Q10
// for (let i = 5; i <= 100; i += 5) {
//     document.write(i + ", ");
// }


































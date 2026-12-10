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


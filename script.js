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





















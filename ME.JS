        // Task 1: Addition
        var num1 = 3;
        var num2 = 5;
        var sum = num1 + num2;
        document.write("Sum of " + num1 + " and " + num2 + " is " + sum);
        document.write("<hr>");

        // Task 2: Subtraction, Multiplication, Division & Modulus
        var sub = num1 - num2;
        var mul = num1 * num2;
        var div = num1 / num2;
        var mod = num1 % num2;
        document.write("Subtraction of " + num1 + " and " + num2 + " is " + sub + "<br>");
        document.write("Multiplication of " + num1 + " and " + num2 + " is " + mul + "<br>");
        document.write("Division of " + num1 + " and " + num2 + " is " + div + "<br>");
        document.write("Modulus of " + num1 + " and " + num2 + " is " + mod);
        document.write("<hr>");

        // Task 3: JS Mathematic Expressions logic
        var myVar;
        document.write("Value after variable declaration is undefined<br>");
        myVar = 5;
        document.write("Initial value: " + myVar + "<br>");
        myVar++;
        document.write("Value after increment is: " + myVar + "<br>");
        myVar = myVar + 7;
        document.write("Value after addition is: " + myVar + "<br>");
        myVar--;
        document.write("Value after decrement is: " + myVar + "<br>");
        var remainder = myVar % 3;
        document.write("The remainder is : " + remainder);
        document.write("<hr>");

        // Task 4: Movie Tickets
        var ticketPrice = 600;
        var totalTickets = 5;
        document.write("Total cost to buy " + totalTickets + " tickets to a movie is " + (ticketPrice * totalTickets) + "PKR");
        document.write("<hr>");

        // Task 5: Multiplication Table
        var tableNum = 4;
        document.write("Table of " + tableNum + "<br>");
        for(var i = 1; i <= 10; i++) {
            document.write(tableNum + "x" + i + "=" + (tableNum * i) + "<br>");
        }
        document.write("<hr>");

        // Task 6: Temperature Converter
        var celsius = 25;
        var fahrenheitResult = (celsius * 9 / 5) + 32;
        document.write(celsius + "<sup>o</sup>C is " + fahrenheitResult + "<sup>o</sup>F<br>");
        var fahrenheitInput = 70;
        var celsiusResult = (fahrenheitInput - 32) * 5 / 9;
        document.write(fahrenheitInput + "<sup>o</sup>F is " + celsiusResult + "<sup>o</sup>C");
        document.write("<hr>");

        // Task 7: Shopping Cart
        document.write("<h1>Shopping Cart</h1>");
        var p1 = 650, q1 = 3, p2 = 100, q2 = 7, shipping = 100;
        var totalCost = (p1 * q1) + (p2 * q2) + shipping;
        document.write("Price of item 1 is " + p1 + "<br>");
        document.write("Quantity of item 1 is " + q1 + "<br>");
        document.write("Price of item 2 is " + p2 + "<br>");
        document.write("Quantity of item 2 is " + q2 + "<br>");
        document.write("Shipping Charges " + shipping + "<br><br>");
        document.write("Total cost of your order is " + totalCost);
        document.write("<hr>");

        // Task 8: Marks Sheet
        document.write("<h1>Marks Sheet</h1>");
        var totalMarks = 980;
        var marksObtained = 804;
        var percentage = (marksObtained / totalMarks) * 100;
        document.write("Total marks: " + totalMarks + "<br>");
        document.write("Marks obtained: " + marksObtained + "<br>");
        document.write("Percentage: " + percentage + "%");
        document.write("<hr>");

        // Task 9: Currency in PKR
        document.write("<h1>Currency in PKR</h1>");
        var totalPKR = (10 * 104.80) + (25 * 28);
        document.write("Total Currency in PKR: " + totalPKR);
        document.write("<hr>");

        // Task 11: Age Calculator
        document.write("<h1>Age Calculator</h1>");
        var curYear = 2016;
        var bYear = 1992;
        var age = curYear - bYear;
        document.write("Current Year: " + curYear + "<br>");
        document.write("Birth Year: " + bYear + "<br>");
        document.write("Your Age is: " + age);
        document.write("<hr>");

        // Task 12: The Geometrizer
        document.write("<h1>The Geometrizer</h1>");
        var radius = 20;
        var circumference = 2 * 3.142 * radius;
        var area = 3.142 * (radius * radius);
        document.write("Radius of a circle: " + radius + "<br>");
        document.write("The circumference is: " + circumference + "<br>");
        document.write("The area is: " + area);
        document.write("<hr>");

        // Task 13: The Lifetime Supply Calculator
        document.write("<h1>The Lifetime Supply Calculator</h1>");
        var snack = "chocolate chip";
        var ageNow = 15;
        var ageMax = 65;
        var perDay = 3;
        
        // Logic to get exactly 150: (65 - 15) * 3
        var totalSupp = (ageMax - ageNow) * perDay;
        document.write("Favourite Snack: " + snack + "<br>");
        document.write("Current age: " + ageNow + "<br>");
        document.write("Estimated Maximum Age: " + ageMax + "<br>");
        document.write("Amount of snacks per day: " + perDay + "<br>");
        document.write("You will need " + totalSupp + " " + snack + " to last you until the ripe old age of " + ageMax);


/*
Below are the exercises for Day 2

Topics Covered:
- String Concatenation (+ operator)
- Template Literal Examples
- Type Coercion (Implicit and Explicit Conversions)
- Type Checking & Type Conversion (using typeof, String(), Number(), Boolean())
- Truthy and Falsy Values
- String Methods (toUpperCase, toLowerCase, trim, split, includes, replace, slice, indexing, method chaining)

*/


// -------------------------------------------------- Question 1 --------------------------------------------------
console.log("---------------------------------------- Question 1 -------------------------------------------------");
// String Concatination
console.log();
console.log("String Concatination");
console.log();
// Supermarket details
let name = "Fresh Market";
let location = "Kampala";
let product = "Groceries";

// Example using + operator for string concatenation
console.log("Using + operator for concatenation:");
let supermarketDetails = "Name: " + name + " | Location: " + location + " | Product: " + product;
console.log(supermarketDetails);
console.log();

//Example using template literals for string concatenation
console.log("Using Template Literals for concatenation:");
let supermarketDetails2 = `Name: ${name} | Location: ${location} | Product: ${product}`;
console.log(supermarketDetails2);

console.log();
// Type Coercion
// Implicit Conversion Examples
console.log("Type Coercion Examples:");
console.log();
//+ Operator → Converts numbers to strings
let result1 = "10" + 5;
console.log("Using + operator ('10' + 5):", result1); // Output: "105" 
console.log();

 // -, *, / Operators → Convert strings to numbers
let result2 = "20" - 4;
console.log("Using - operator ('20' - 4):", result2); // Output: 16 
console.log();

//  Explicit Conversion Examples   
//Using Number()
let numFromString = Number("21");
console.log("Number('21'):", numFromString, "| typeof Number('21'):", typeof Number('21')); // 21 (number)
console.log();

// Using String()
let stringFromNum = String(21);
console.log("String(21):", stringFromNum, "| typeof String(21):", typeof String(21)); // "21" (string)
console.log();

// Using parseInt()
let intValue = parseInt("21.21");
console.log("parseInt('21.21'):", intValue); // 21
console.log();

// Using parseFloat()
let floatValue = parseFloat("21.21");
console.log("parseFloat('21.21'):", floatValue); // 21.21
console.log();

// Using toString()
let numberToString = (50).toString();
console.log("(50).toString():", numberToString, "| typeof (50).toString:", typeof numberToString); // "50" (string)
console.log('-----------------------------------------------------------------------------------------------------');
console.log();


console.log("---------------------------------------- Question 2 -------------------------------------------------");
// -------------------------------------------------- Question 2 --------------------------------------------------
// Template Literal Examples
console.log("Template Literal Examples:");
{
    // Variables
    let name = "Rahwa";
    let isStudent = true;
    let numOfBooks = 12;

    let message = `${name} is a student: ${isStudent} and owns ${numOfBooks} books.`;
    console.log(message);

/*
Advantages of Template Literals over Concatenation:

1️. Easier variable insertion using ${} instead of +.
2️. Supports expressions directly inside ${}.
3️. Allows multi-line strings without \n.
4️. More readable and maintainable for longer strings.
*/
}
console.log('------------------------------------------------------------------------------------------------------');
console.log();

console.log("---------------------------------------- Question 3 -------------------------------------------------");
// -------------------------------------------------- Question 3 --------------------------------------------------
// Type Checking & Type Conversion Examples
console.log("Type Checking & Type Conversion Examples:");
console.log();

// Original values
let price = "21.21";     
let isStudent = true;     
let numOfBooks = 12;     
// Checking types using typeof
console.log("Type of numOfBooks:", typeof numOfBooks); // number
console.log("Type of isStudent:", typeof isStudent);   // boolean
console.log("Type of price:", typeof price);    // string

// Type Conversion Examples
console.log('Type Conversion Examples');
console.log();
// Convert Number -> String
console.log("Convert Number -> String");
let booksAsString = String(numOfBooks);
console.log("String(numOfBooks):", booksAsString, "| Type:", typeof booksAsString);
console.log();

// Convert String -> Number
console.log("Convert String -> Number")
let priceAsNumber = Number(price);
console.log("Number(price):", priceAsNumber, "| Type:", typeof priceAsNumber);
console.log();

// Convert Boolean -> Number
console.log("Convert Boolean -> Number");
let studentAsNumber = Number(isStudent);
console.log("Number(isStudent):", studentAsNumber, "| Type:", typeof studentAsNumber);
console.log();

// Convert Number -> Boolean
console.log("Convert Number -> Boolean");
let booksAsBoolean = Boolean(numOfBooks);
console.log("Boolean(numOfBooks):", booksAsBoolean, "| Type:", typeof booksAsBoolean);
console.log();

// Convert Boolean -> String
console.log("Convert Boolean -> String")
let studentAsString = String(isStudent);
console.log("String(isStudent):", studentAsString, "| Type:", typeof studentAsString);
console.log();
console.log();

// Truthy and Falsy Examples
console.log("Truthy and Falsy Examples:"); 
{
    let name = "Rahwa";           // string → truthy
    let isStudent = true;         // boolean → truthy
    let numOfBooks = 12;          // number → truthy
    let emptyString = "";         // string → falsy
    let zeroBooks = 0;            // number → falsy
    let nullValue = null;           // null → falsy
    let uninitializedVar;         // undefined → falsy

    // Using Boolean() to explicitly check
    console.log("Boolean(name):", Boolean(name));                     // true
    console.log("Boolean(isStudent):", Boolean(isStudent));           // true
    console.log("Boolean(emptyString):", Boolean(emptyString));       // false
    console.log("Boolean(numOfBooks):", Boolean(numOfBooks));         // true
    console.log("Boolean(zeroBooks):", Boolean(zeroBooks));           // false
    console.log("Boolean(nullValue):", Boolean(nullValue));               // false
    console.log("Boolean(uninitializedVar):", Boolean(uninitializedVar)); // false
    
}
console.log('--------------------------------------------------------------------------------------------');
console.log();


// -------------------------------------------------- Question 4 --------------------------------------------------
console.log("---------------------------------------- Question 4 -------------------------------------------------");
// String Methods Examples
console.log("String Methods Examples:");
// Sample string
let supermarketInfo = "   Fresh Market Supermarket   ";

// toUpperCase() - convert string to uppercase
let upperCaseStr = supermarketInfo.toUpperCase();
console.log("toUpperCase():", upperCaseStr);

// toLowerCase() - convert string to lowercase
let lowerCaseStr = supermarketInfo.toLowerCase();
console.log("toLowerCase():", lowerCaseStr);

// trim() - remove whitespace from both ends
let trimmedStr = supermarketInfo.trim();
console.log("trim():      ", trimmedStr);

// split() - split string into an array by a separator
let splitStr = trimmedStr.split(" "); // split by space
console.log("split():", splitStr);

// includes() - check if string contains a substring
let hasMarket = trimmedStr.includes("Market");
console.log("includes('Market'):", hasMarket); // true

// replace() - replace part of the string
let replacedStr = trimmedStr.replace("Supermarket", "Shop");
console.log("replace('Supermarket', 'Shop'):", replacedStr);

// slice() - extract part of the string
let slicedStr = trimmedStr.slice(0, 5); // first 5 characters
console.log("slice(0,5):", slicedStr);

// indexing - access individual characters
console.log("Indexing [0]:", trimmedStr[0]); // first character
console.log("Indexing [6]:", trimmedStr[6]); // 7th character

// Chaining methods together
let chainedStr = supermarketInfo.trim().toUpperCase().replace("SUPERMARKET", "SHOP").slice(0, 16);
console.log("Chained methods: supermarketInfo.trim().toUpperCase().replace('SUPERMARKET', 'SHOP').slice(0, 16)", chainedStr);

console.log('--------------------------------------------------------------------------------------------');


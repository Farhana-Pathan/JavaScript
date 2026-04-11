
// Question1 total
Dal = 100;
Roti = 10;
Icecream = 30;
totalCost = Dal + (2 * Roti) + Icecream;

// Question2 GST 
I_Phone15 = 79990;
Air_pods = 24990; //2x
GST_I_Phone15 = (I_Phone15 * 18) / 100;
GST_Air_pods = 2*(Air_pods * 18) / 100;
Total_GST = GST_I_Phone15 + GST_Air_pods;

// Question3 create a String Using all 3 methods

"Hello World"
'Hello World'
`Hello World`

// Method 1: Using String Concatenation
let str1 = "Hello";
let str2 = "World";
let concatenatedString = str1 + " " + str2; // Output: "Hello World"
// Method 2: Using Template Literals
let name = "Alice";
let age = 30;
let templateLiteralString = `My name is ${name} and I am ${age} years old.`; // Output: "My name is Alice and I am 30 years old."
// Method 3: Using String Constructor
let stringConstructor = new String("This is a string created using the String constructor."); // Output: "This is a string created using the String constructor."

//Question4 Concatenate the following two strings using all 3 methods

string1 = "Hello";
string2 = "World";
string1 + " " + string2; 
num = 10;
string1 + " " + string2 + " " + num; 


let string1 = "Hello";
let string2 = "World";
// Method 1: Using String Concatenation
let concatenatedString1 = string1 + " " + string2;  // Output: "Hello World"
// Method 2: Using Template Literals
let concatenatedString2 = `${string1} ${string2}`;  // Output: "Hello World"
// Method 3: Using String Constructor
let concatenatedString3 = new String(string1 + " " + string2);  // Output: "Hello World"
# BMI Calculator
## Student 
 Name:Arsen Sagidanov
 
 Group:SE-2510
## About the Project

This is my first backend project using Node.js and Express.js.
I created a simple BMI Calculator.Users can enter their weight and height,and the application calculates their BMI and shows the result.

## Technologies that I used
Node.js; Express.js; HTML; CSS; JavaScript.

## Project Structure

```text
bmi-calculator/
├── controllers/
│   └── bmiController.js
├── routes/
│   └── bmiRoutes.js
├── views/
│   └── index.html
├── public/
│   └── style.css
├── server.js
├── package.json
└── README.md
```

## Development Process

### 1. Project Setup

First,I created a new Node.js project and installed Express.js.
[![alt text](image-1.png)]

### 2. Creating the Server

I created server.js and configured my Express server to run on port 3000.
I also added middleware to handle form data.

[![alt text](image-4.png) ]

### 3. Creating Routes and Controller

I created separate files for routes and controller logic.
The GET route opens the calculator page. The POST route receives the entered values and sends them to the BMI calculation function.
[![alt text](image-5.png) ![alt text](image-6.png) ![alt text](image-7.png) ![alt text](image-8.png)]

### 4. BMI Calculation

I added the BMI formula:
BMI = weight / (height * height)

I also added input validation and four BMI categories:
1) Underweight
2) Normal Weight
3) Overweight
4) Obese

[![alt text](image-9.png) ![alt text](image-10.png)]

### 5. Designing the Page

I created the calculator form using HTML and styled it with CSS.

[![alt text](image-11.png) ![alt text](image-12.png) ![alt text](image-13.png) ![alt text](image-14.png) ![alt text](image-15.png) ![alt text](image-16.png)]

## What I Learned

While working on this assignment,I learned how to create a server with Node.js and Express.js.I practiced working with GET and POST requests,routes,middleware and form validation.I also learned how to organize backend files and connect the HTML form with the server.




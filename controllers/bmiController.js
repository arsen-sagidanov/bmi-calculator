const path = require('path');

function showForm(req, res){
    res.sendFile(path.join(__dirname,'../views/index.html'));
}

function calculateBMI(req, res){
    const{weight, height} = req.body;

    if(weight === undefined ||
       height === undefined ||
       String(weight).trim() === '' ||
       String(height).trim() === ''
    ){
        return res.status(400).send('Please enter your weight and height!');
    }

    const weightValue = Number(weight);
    const heightValue = Number(height);

    if(
        !Number.isFinite(weightValue) ||
        !Number.isFinite(heightValue) ||
        weightValue <= 0 ||
        heightValue <= 0
    ){
        return res.status(400).send('Weight and height must be positive numbers');
    }

    const bmi = weightValue / (heightValue * heightValue);
    const result = bmi.toFixed(2);

    let category;
    let color;

    if(bmi < 18.5){
        category = 'Underweight';
        color = '#3498db';
    }
    else if(bmi < 25){
        category = 'Normal weight';
        color = '#27ae60';
    }
    else if(bmi < 30){
        category = 'Overweight';
        color = '#f39c12';
    }
    else{
        category = 'Obese';
        color = '#e74c3c';
    }

    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport"
                  content="width=device-width, initial-scale=1.0">
            <title>BMI Result</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container">
                <h1>Your BMI Result</h1>

                <div class="result">
                    <h2>${result}</h2>
                    <p style="color: ${color};">
                        ${category}
                    </p>
                </div>

                <a href="/" class="back-button">
                    Calculate Again
                </a>
            </div>
        </body>
        </html>
    `);
}

module.exports = {
    showForm,
    calculateBMI
};

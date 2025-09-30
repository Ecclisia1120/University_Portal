// Wait for the DOM to be fully loaded before running scripts
document.addEventListener('DOMContentLoaded', function() {

    // --- Plain JavaScript: Form Progress Bar Update ---
    const registrationForm = document.getElementById('registration-form');
    const progressBar = document.getElementById('form-progress');
    // We select inputs that are essential for registration completion
    const requiredInputs = registrationForm.querySelectorAll('input[required]');
    const totalRequired = requiredInputs.length;

    // This function updates the progress bar based on filled required inputs
    const updateProgress = () => {
        let filledCount = 0;
        requiredInputs.forEach(input => {
            // Check if text-based inputs have a value or if radio is checked
            if ((input.type !== 'radio' && input.value.trim() !== '') || (input.type === 'radio' && document.querySelector(`input[name="${input.name}"]:checked`))) {
                filledCount++;
            }
        });
        // To avoid double counting radios, we get the unique count
        const radioGroups = new Set([...requiredInputs].filter(i => i.type === 'radio').map(i => i.name));
        let checkedRadioGroups = 0;
        radioGroups.forEach(name => {
            if (document.querySelector(`input[name="${name}"]:checked`)) {
                checkedRadioGroups++;
            }
        });

        const nonRadioInputs = [...requiredInputs].filter(i => i.type !== 'radio');
        let filledNonRadio = 0;
        nonRadioInputs.forEach(input => {
            if (input.value.trim() !== '') filledNonRadio++;
        });

        const totalProgressFields = nonRadioInputs.length + radioGroups.size;
        const filledProgressFields = filledNonRadio + checkedRadioGroups;

        const progressPercentage = (filledProgressFields / totalProgressFields) * 100;
        progressBar.value = progressPercentage;
    };

    // Add an event listener to the form to detect changes in any input
    registrationForm.addEventListener('input', updateProgress);


    // --- Plain JavaScript: BMI Calculator ---
    const calculateBmiBtn = document.getElementById('calc-bmi-btn');
    const heightInput = document.getElementById('height');
    const weightInput = document.getElementById('weight');
    const bmiResult = document.getElementById('bmi-result');

    calculateBmiBtn.onclick = function() {
        const height = parseFloat(heightInput.value);
        const weight = parseFloat(weightInput.value);

        if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
            bmiResult.textContent = 'Please enter valid height and weight.';
            return;
        }

        // BMI Calculation: weight (kg) / (height (m))^2
        const heightInMeters = height / 100;
        const bmi = weight / (heightInMeters * heightInMeters);
        
        bmiResult.textContent = `Your BMI is ${bmi.toFixed(2)}`;
    };
});


// --- jQuery: Currency Converter ---
// This code runs after the document is ready, ensuring all elements are available.
$(document).ready(function() {

    // Pre-defined conversion rates (static for this example)
    const rates = {
        usd: 0.012, // 1 INR = 0.012 USD
        eur: 0.011, // 1 INR = 0.011 EUR
        gbp: 0.0095 // 1 INR = 0.0095 GBP
    };

    function convertCurrency() {
        const amountInr = parseFloat($('#inr-amount').val());
        const targetCurrency = $('#currency-select').val();
        const resultDisplay = $('#currency-result');

        if (isNaN(amountInr) || amountInr < 0) {
            resultDisplay.text('Please enter a valid amount.');
            return;
        }

        const rate = rates[targetCurrency];
        const convertedAmount = amountInr * rate;
        
        resultDisplay.text(`${amountInr.toLocaleString('en-IN')} INR = ${convertedAmount.toFixed(2)} ${targetCurrency.toUpperCase()}`);
    }

    // Attach event handlers using jQuery
    // 1. 'keyup' event for dynamic calculation as the user types
    $('#inr-amount').on('keyup', convertCurrency);
    
    // 2. 'change' event for when the user selects a new currency
    $('#currency-select').on('change', convertCurrency);

});
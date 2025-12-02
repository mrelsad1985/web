function calculateRating() {
    // Get values from inputs
    const food = parseFloat(document.getElementById('food').value) || 0;
    const service = parseFloat(document.getElementById('service').value) || 0;
    const ambience = parseFloat(document.getElementById('ambience').value) || 0;
    const value = parseFloat(document.getElementById('value').value) || 0;

    // Validate inputs
    if (food < 0 || food > 5 || service < 0 || service > 5 || ambience < 0 || ambience > 5 || value < 0 || value > 5) {
        alert("Please enter values between 0 and 5.");
        return;
    }

    // Calculate average
    const average = (food + service + ambience + value) / 4;
    const roundedAverage = average.toFixed(1);

    // Display result
    const resultBox = document.getElementById('result');
    const scoreSpan = document.getElementById('overall-score');
    const messageP = document.getElementById('rating-message');

    scoreSpan.textContent = roundedAverage;
    resultBox.style.display = 'block';

    // Set message based on score
    if (average >= 4.5) {
        messageP.textContent = "Excellent! Highly recommended.";
        resultBox.style.borderColor = "#2ecc71";
    } else if (average >= 3.5) {
        messageP.textContent = "Good. Worth a visit.";
        resultBox.style.borderColor = "#3498db";
    } else if (average >= 2.5) {
        messageP.textContent = "Average. Could be better.";
        resultBox.style.borderColor = "#f1c40f";
    } else {
        messageP.textContent = "Poor. Needs improvement.";
        resultBox.style.borderColor = "#e74c3c";
    }
}

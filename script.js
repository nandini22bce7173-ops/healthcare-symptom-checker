// Our symptom database - this is where the magic happens
const symptomDatabase = {
    "headache": [
        { name: "Migraine", description: "Severe headache often with nausea and sensitivity to light" },
        { name: "Tension Headache", description: "Mild to moderate pain often described as a tight band around the head" },
        { name: "Dehydration", description: "Headache caused by insufficient fluid intake" },
        { name: "Sinus Infection", description: "Headache with facial pain and congestion" }
    ],
    "fever": [
        { name: "Common Cold", description: "Mild fever with runny nose and cough" },
        { name: "Flu (Influenza)", description: "High fever with body aches and fatigue" },
        { name: "COVID-19", description: "Fever with cough and possible loss of taste/smell" },
        { name: "Viral Infection", description: "General viral illness with elevated temperature" }
    ],
    "cough": [
        { name: "Common Cold", description: "Mild cough with runny nose" },
        { name: "Bronchitis", description: "Persistent cough that may produce mucus" },
        { name: "Allergies", description: "Dry cough with sneezing and itchy eyes" },
        { name: "Asthma", description: "Wheezing cough that worsens at night or with exercise" }
    ],
    "chest pain": [
        { name: "Acid Reflux", description: "Burning sensation in chest after eating" },
        { name: "Muscle Strain", description: "Pain that worsens with movement" },
        { name: "Anxiety", description: "Chest tightness during stressful situations" },
        { name: "Seek Emergency Care", description: "If pain is severe, radiates to arm/jaw, or comes with shortness of breath" }
    ],
    "stomach pain": [
        { name: "Food Poisoning", description: "Cramping with nausea and diarrhea" },
        { name: "Gas", description: "Bloating and sharp, intermittent pains" },
        { name: "Irritable Bowel Syndrome", description: "Chronic abdominal discomfort with bowel changes" },
        { name: "Appendicitis", description: "Severe pain in lower right abdomen - seek immediate care" }
    ]
};

function checkSymptom() {
    const input = document.getElementById('symptomInput').value.toLowerCase().trim();
    const resultsDiv = document.getElementById('results');
    
    // Clear previous results
    resultsDiv.innerHTML = '';
    
    if (!input) {
        resultsDiv.innerHTML = '<p style="color: red;">Please enter a symptom</p>';
        return;
    }
    
    // Find matching conditions
    let foundConditions = [];
    
    // Check for exact match first
    if (symptomDatabase[input]) {
        foundConditions = symptomDatabase[input];
    } else {
        // Check for partial matches
        for (const symptom in symptomDatabase) {
            if (symptom.includes(input) || input.includes(symptom)) {
                foundConditions = foundConditions.concat(symptomDatabase[symptom]);
            }
        }
    }
    
    // Display results
    if (foundConditions.length > 0) {
        resultsDiv.innerHTML = '<h3>Possible Conditions:</h3>';
        foundConditions.forEach(condition => {
            const conditionElement = document.createElement('div');
            conditionElement.className = 'condition-item';
            conditionElement.innerHTML = `
                <strong>${condition.name}</strong>
                <p>${condition.description}</p>
            `;
            resultsDiv.appendChild(conditionElement);
        });
    } else {
        resultsDiv.innerHTML = '<p>No specific conditions found for that symptom. Please consult a healthcare professional.</p>';
    }
}

// Allow pressing Enter to search
document.getElementById('symptomInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkSymptom();
    }
});
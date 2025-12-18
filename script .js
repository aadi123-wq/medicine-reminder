const medicineDatabase = {
    "paracetamol": {
        times: "2 times a day",
        schedule: "Morning and Night",
        instruction: "After food",
        purpose: "Used to reduce fever and pain"
    },
    "crocin": {
        times: "3 times a day",
        schedule: "Morning, Afternoon, Night",
        instruction: "After food",
        purpose: "Pain relief and fever control"
    },
    "azithromycin": {
        times: "1 time a day",
        schedule: "Morning",
        instruction: "Before food",
        purpose: "Antibiotic for infections"
    }
};

function searchMedicine() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const resultDiv = document.getElementById("result");

    if (medicineDatabase[input]) {
        const med = medicineDatabase[input];
        resultDiv.innerHTML = `
            <h3>Medicine Found ✅</h3>
            <p><strong>Name:</strong> ${input}</p>
            <p><strong>Purpose:</strong> ${med.purpose}</p>
            <p><strong>Dosage:</strong> ${med.times}</p>
            <p><strong>Schedule:</strong> ${med.schedule}</p>
            <p><strong>Instruction:</strong> ${med.instruction}</p>
        `;
    } else {
        resultDiv.innerHTML = `
            <h3>Medicine Not Found ❌</h3>
            <p>Please check the spelling or consult a doctor.</p>
        `;
    }
}

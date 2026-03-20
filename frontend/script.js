const API = "http://localhost:5000/api/patients";

// Load patients
async function loadPatients() {
  const res = await fetch(API);
  const data = await res.json();

  const table = document.getElementById("patientTable");
  const count = document.getElementById("count");

  table.innerHTML = "";
  count.innerText = data.length;

  data.forEach(p => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${p.name}</td>
      <td>${p.age}</td>
      <td>${p.condition}</td>
    `;
    table.appendChild(row);
  });
}

// ADD PATIENT (👇 THIS IS THE FUNCTION YOU ASKED ABOUT)
async function addPatient() {
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const condition = document.getElementById("condition").value;

  if (!name || !age || !condition) {
    alert("Please fill all fields!");
    return;
  }

  const res = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, age, condition })
  });

  const newPatient = await res.json();

  // 🔥 instantly add to table
  const table = document.getElementById("patientTable");

  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${newPatient.name}</td>
    <td>${newPatient.age}</td>
    <td>${newPatient.condition}</td>
  `;

  table.appendChild(row);

  // clear inputs
  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
  document.getElementById("condition").value = "";
}

// Load when page starts
loadPatients();
function go(page) {
  window.location.href = page;
}
// Slider live update
const slider = document.getElementById("slider");
const value = document.getElementById("value");

if (slider) {
  value.innerText = slider.value + "%";

  slider.oninput = function () {
    value.innerText = this.value + "%";
  };
}
// Run only if charts exist
if (document.getElementById("lineChart")) {

  // LINE CHART
  new Chart(document.getElementById("lineChart"), {
    type: "line",
    data: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      datasets: [{
        label: "Adherence %",
        data: [70, 75, 80, 78, 85, 90],
        borderColor: "#2563eb",
        fill: false
      }]
    }
  });

  // BAR CHART
  new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
      labels: ["Rajesh", "Priya", "Anil", "Sunita", "Vikram", "Lakshmi"],
      datasets: [{
        label: "Adherence %",
        data: [95, 78, 45, 92, 88, 67],
        backgroundColor: [
          "#16a34a",
          "#ea580c",
          "#dc2626",
          "#16a34a",
          "#16a34a",
          "#ea580c"
        ]
      }]
    }
  });

  // PIE CHART
  new Chart(document.getElementById("pieChart"), {
    type: "pie",
    data: {
      labels: ["Completed", "Partial", "Missed"],
      datasets: [{
        data: [3, 2, 1],
        backgroundColor: [
          "#16a34a",
          "#ea580c",
          "#dc2626"
        ]
      }]
    }
  });

}
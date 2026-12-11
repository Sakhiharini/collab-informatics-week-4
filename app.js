
// ITX 4112 Week 4 Lab: Collaborative JSON Clinic Board
// Partner B (Browser developer) completes TODO 3 to TODO 8 in this file.

const statusFilter = document.querySelector("#status-filter");
const patientList = document.querySelector("#patient-list");
const patientCount = document.querySelector("#patient-count");
const errorMessage = document.querySelector("#error-message");
const cardTemplate = document.querySelector("#patient-card-template");

// Holds the patient array after patients.json has been loaded and parsed.
let allPatients = [];

async function loadPatients() {
  try {
    // TODO 3 — Fetch the JSON file and check the HTTP result.
    const response = await fetch("patients.json");

    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }

    // TODO 4 — Turn the JSON text into JavaScript data.
    const jsonText = await response.text();
    const data = JSON.parse(jsonText);

    allPatients = data.clinic.patients;
    renderPatients();
  } catch (error) {
    if (error instanceof SyntaxError) {
      showError("patients.json is not valid JSON. " + error.message);
    } else {
      showError("Could not load patient records. " + error.message);
    }
  }
}

function renderPatients() {
  const selected = statusFilter.value;
  patientList.replaceChildren();

  // TODO 5 — Filter by status.
  const visiblePatients = allPatients.filter(
    p => selected === "all" || p.status === selected
  );

  visiblePatients.forEach(createPatientCard);
  patientCount.textContent =
    visiblePatients.length + " of " + allPatients.length + " patients shown";
}

function createPatientCard(patient) {
  const card = cardTemplate.content.firstElementChild.cloneNode(true);
  card.classList.add(patient.status);

  // TODO 6 — Display the patient name safely.
  const nameHeading = card.querySelector(".patient-name");
  nameHeading.textContent = patient.name;

  card.querySelector(".status-badge").textContent = patient.status;
  card.querySelector(".patient-meta").textContent = patient.id + " • " + patient.ward;
  card.querySelector(".patient-condition").textContent = "Condition: " + patient.condition;

  // TODO 7 — Read a nested value safely.
  const language = patient.contact?.preferredLanguage ?? "Not recorded";
  card.querySelector(".patient-language").textContent =
    "Preferred language: " + language;

  const allergies = patient.allergies ?? [];
  card.querySelector(".patient-allergies").textContent =
    "Allergies: " + (allergies.length > 0 ? allergies.join(", ") : "None recorded");

  // TODO 8 — Loop through the observations array.
  const observationList = card.querySelector(".observation-list");

  (patient.observations ?? []).forEach(obs => {
    const item = document.createElement("li");
    item.textContent = obs.code + " " + obs.value + " " + obs.unit;
    observationList.append(item);
  });

  // Provided: the button hands this patient to message.js.
  card.querySelector(".view-json").addEventListener("click", () => {
    if (typeof showJsonMessage === "function") {
      showJsonMessage(patient);
    }
  });

  patientList.append(card);
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  patientCount.textContent = "";
}

statusFilter.addEventListener("change", renderPatients);
loadPatients();

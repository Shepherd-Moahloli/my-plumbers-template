// This file manages the loading and display of service data from the services.json file, allowing for dynamic updates to the services section.

document.addEventListener("DOMContentLoaded", () => {
  fetchServices();
});

function fetchServices() {
  fetch("../data/services.json")
    .then((response) => response.json())
    .then((data) => displayServices(data))
    .catch((error) => console.error("Error fetching services:", error));
}

function displayServices(data) {
  const servicesContainer = document.querySelector(".service-grid");
  if (!servicesContainer) {
    // container not present yet — avoid throwing and exit gracefully
    console.warn("services: .service-grid not found, skipping render");
    return;
  }
  servicesContainer.innerHTML = renderServicesMarkup(data);
}

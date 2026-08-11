// This file manages the loading and display of service data from the services.json file, allowing for dynamic updates to the services section.

document.addEventListener('DOMContentLoaded', () => {
    fetchServices();
});

function fetchServices() {
    fetch('../data/services.json')
        .then(response => response.json())
        .then(data => displayServices(data))
        .catch(error => console.error('Error fetching services:', error));
}

function displayServices(services) {
    const servicesContainer = document.getElementById('services-container');
    servicesContainer.innerHTML = '';

    services.forEach(service => {
        const serviceElement = document.createElement('div');
        serviceElement.classList.add('service-item');

        serviceElement.innerHTML = `
            <h3>${service.title}</h3>
            <p>${service.description}</p>
            <p>Price: ${service.price}</p>
        `;

        servicesContainer.appendChild(serviceElement);
    });
}
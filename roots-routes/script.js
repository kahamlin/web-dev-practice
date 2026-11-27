const form = document.querySelector("#country-form");
const country = document.querySelector("#country");
const countryName = document.querySelector("#country-name");
const capital = document.querySelector("#capital");
const region = document.querySelector("#region");

// TODO J1: Select the subregion and population elements using querySelector.
const subregion = document.querySelector("#subregion");
const population = document.querySelector("#population");
const timezone = document.querySelector("#timezones");

form.addEventListener("submit", function(event) {

    // TODO J2: Prevent the default form submission.
    event.preventDefault();

    // TODO J3: Retrieve the dropdown value and store it in selectedCountry.
    const selectedCountry = country.value;

    const url = "https://countries.dev/alpha/" + selectedCountry;
    countryName.textContent = "Loading...";

    // TODO J4: Use fetch() to request information from url.
    fetch(url)
    // TODO J5: Add a .then() that parses the response as JSON.
    .then(response => response.json())
    // Insert both lines directly above the .then() below.
        .then(data => {
            console.log(data);
            countryName.textContent = data.name;

            // TODO J6: Display the capital.
            capital.textContent = data.capital;
            // TODO J7: Display the region.
            region.textContent = data.region;
            // TODO J8: Display the subregion.
            subregion.textContent = data.subregion;
            // TODO J9: Display the population.
            population.textContent = data.population;
            // TODO J10: Display your additional detail (Part 4).
            timezone.textContent = data.timezones;
        })
        .catch(error => {
            console.error(error);
            countryName.textContent = "Unable to load country information.";
        });
});

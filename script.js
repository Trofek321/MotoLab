console.log("MotoLog is running!");

let mileage = 12450;
let expenses = 0;

let bike = {
    brand: "Rieju",
    model: "MRT 50",
    year: 2017,
    engine: "50cc 2-stroke"
};

const bikeForm = document.getElementById("bike-form");

const brandInput = document.getElementById("brand-input");
const modelInput = document.getElementById("model-input");
const yearInput = document.getElementById("year-input");
const engineInput = document.getElementById("engine-input");

function updateBikeDisplay() {
    document.getElementById("bike-name").textContent =
        bike.brand + " " + bike.model;

    document.getElementById("bike-details").textContent =
        bike.year + " • " + bike.engine;
}
const savedBike = localStorage.getItem("motoLogBike");

if (savedBike) {
    bike = JSON.parse(savedBike);
    brandInput.value = bike.brand;
    yearInput.value = bike.year;
    brandSelect.dispatchEvent(new Event("change"));
modelSelect.value = bike.model;
engineInput.value = bike.engine;
}


updateBikeDisplay();


bikeForm.addEventListener("submit", function(event) {
    event.preventDefault();

    bike.brand = brandInput.value;
    bike.model = modelInput.value;
    bike.year = yearInput.value;
    bike.engine = engineInput.value;

    updateBikeDisplay();

    localStorage.setItem("motoLogBike", JSON.stringify(bike));
});

const resetButton = document.getElementById("reset-bike");
resetButton.addEventListener("click", function() {
    localStorage.removeItem("motoLogBike");
    location.reload();
});

const motorcycleDatabase = {
Yamaha: {
    "YZ125": "125cc 2-stroke",
    "YZ250": "250cc 2-stroke",
    "YZ250F": "250cc 4-stroke",
    "YZ450F": "450cc 4-stroke"
},
KTM: {
    "EXC 125": "125cc 2-stroke",
    "EXC 250": "250cc 2-stroke",
    "EXC 300": "300cc 2-stroke",
    "EXC-F 350": "350cc 4-stroke"
},
Rieju: {
    "MRT 50": "50cc 2-stroke",
    "MR 200": "200cc 2-stroke",
    "MR 300": "300cc 2-stroke"
},
Honda: {
    "CR125R": "125cc 2-stroke",
    "CR250R": "250cc 2-stroke",
    "CRF250R": "250cc 4-stroke",
    "CRF450R": "450cc 4-stroke"
},
Suzuki: {
    "RM125": "125cc 2-stroke",
    "RM250": "250cc 2-stroke",
    "RM-Z250": "250cc 4-stroke",
    "RM-Z450": "450cc 4-stroke"
},
Kawasaki: {
    "KX125": "125cc 2-stroke",
    "KX250": "250cc 2-stroke",
    "KX250F": "250cc 4-stroke",
    "KX450F": "450cc 4-stroke"
},
};
const brandSelect = document.getElementById("brand-input");
const modelSelect = document.getElementById("model-input");

brandSelect.addEventListener("change", function() {
        const models = motorcycleDatabase[brandSelect.value];

    modelSelect.innerHTML = '<option value="">Choose model</option>';

    for (const model in models) {
        modelSelect.innerHTML +=
            `<option value="${model}">${model}</option>`;
    }

    modelSelect.disabled = false;
});
modelSelect.addEventListener("change", function() {
    const brand = brandSelect.value;
    const model = modelSelect.value;
    engineInput.value = motorcycleDatabase[brand][model];
});
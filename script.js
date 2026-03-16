// ====== Initialize Default Cars ======
function initializeCars(){
    if(!localStorage.getItem("cars")){
        const defaultCars = [
            {name: "BMW X5", brand: "BMW", model: "2022", price: 80000, serviceType: "sale",
             image: "E:\Depi Round4\Car Management System\images (1).jpg"},
            {name: "Audi A6", brand: "Audi", model: "2021", price: 60000, serviceType: "sale",
             image: "E:\Depi Round4\Car Management System\images (2).jpg"},
            {name: "Toyota Corolla", brand: "Toyota", model: "2020", price: 100, serviceType: "rent",
             image: "https://cdn.pixabay.com/photo/2012/05/29/00/43/toyota-49214_960_720.jpg"},
            {name: "Mercedes C-Class", brand: "Mercedes", model: "2022", price: 90000, serviceType: "sale",
             image: "E:\Depi Round4\Car Management System\images (3).jpg"},
            {name: "Ford Mustang", brand: "Ford", model: "2019", price: 200, serviceType: "rent",
             image: "E:\Depi Round4\Car Management System\images.jpg"}
        ];
        localStorage.setItem("cars", JSON.stringify(defaultCars));
    }
}
initializeCars();

// ====== Admin Login ======
const loginBtn = document.getElementById("loginBtn");
const loginSection = document.getElementById("loginSection");
const dashboardSection = document.getElementById("dashboardSection");

loginBtn.addEventListener("click", ()=>{
    loginSection.style.display = "none";
    dashboardSection.style.display = "block";
    displayCars();
});

// ====== Car Management ======
const carForm = document.getElementById("carForm");
const imageInput = document.getElementById("carImage");
let editIndex = -1;

function getCars(){ return JSON.parse(localStorage.getItem("cars") || "[]"); }
function saveCars(cars){ localStorage.setItem("cars", JSON.stringify(cars)); }

function displayCars(){
    const carsList = document.getElementById("carsList");
    const cars = getCars();
    carsList.innerHTML = "";
    cars.forEach((car,index)=>{
        const card = document.createElement("div");
        card.className = "car-card";
        card.innerHTML = `
            <img src="${car.image}" alt="${car.name}">
            <strong>${car.name}</strong>
            <p>Brand: ${car.brand}</p>
            <p>Model: ${car.model}</p>
            <p>Price: $${car.price}</p>
            <p>Service: ${car.serviceType}</p>
            <button onclick="editCar(${index})">Edit</button>
            <button onclick="deleteCar(${index})">Delete</button>
        `;
        carsList.appendChild(card);
    });
}

carForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    if(imageInput.files && imageInput.files[0]){
        const reader = new FileReader();
        reader.onload = function(e){
            saveCar(e.target.result);
        }
        reader.readAsDataURL(imageInput.files[0]);
    } else {
        alert("Please select an image!");
    }
});

function saveCar(imageData){
    const name = document.getElementById("carName").value.trim();
    const brand = document.getElementById("brand").value.trim();
    const model = document.getElementById("model").value.trim();
    const price = document.getElementById("price").value.trim();
    const serviceType = document.getElementById("serviceType").value;
    if(!name || !brand || !model || !price || !serviceType){ alert("All fields required"); return; }

    const cars = getCars();
    const carData = {name, brand, model, price, serviceType, image: imageData};
    if(editIndex >= 0){ cars[editIndex] = carData; editIndex = -1; } else { cars.push(carData); }
    saveCars(cars);
    carForm.reset();
    displayCars();
}

function editCar(index){
    const car = getCars()[index];
    document.getElementById("carName").value = car.name;
    document.getElementById("brand").value = car.brand;
    document.getElementById("model").value = car.model;
    document.getElementById("price").value = car.price;
    document.getElementById("serviceType").value = car.serviceType;
    editIndex = index;
}

function deleteCar(index){
    const cars = getCars();
    if(confirm("Are you sure to delete?")){ cars.splice(index,1); saveCars(cars); displayCars(); }
}

// ====== User Flow ======
const userLoginBtn = document.getElementById("userLoginBtn");
const userDashboard = document.getElementById("userDashboard");

userLoginBtn.addEventListener("click",()=>{
    userDashboard.style.display = "block";
    displayUserCars();
});

function displayUserCars(filterBrand="", filterService=""){
    const cars = getCars();
    const carsList = document.getElementById("userCarsList");
    carsList.innerHTML = "";

    const filteredCars = cars
        .filter(car => filterBrand ? car.brand.toLowerCase().includes(filterBrand.toLowerCase()) : true)
        .filter(car => filterService ? car.serviceType === filterService : true);

    if(filteredCars.length === 0){ carsList.innerHTML = "<p>No cars found.</p>"; return; }

    filteredCars.forEach((car,index)=>{
        const card = document.createElement("div");
        card.className = "car-card";
        card.innerHTML = `
            <img src="${car.image}" alt="${car.name}">
            <strong>${car.name}</strong>
            <p>Brand: ${car.brand}</p>
            <p>Model: ${car.model}</p>
            <p>Price: $${car.price}</p>
            <p>Service: ${car.serviceType}</p>
            <button onclick="selectCar(${index})">${car.serviceType==='rent'?'Rent':'Buy'}</button>
        `;
        carsList.appendChild(card);
    });
}

// Apply Filter
document.getElementById("applyFilter").addEventListener("click", ()=>{
    const brand = document.getElementById("filterBrand").value.trim();
    const service = document.getElementById("filterService").value;
    displayUserCars(brand,service);
});

// ====== Checkout ======
let selectedCarIndex = -1;

function selectCar(index){
    selectedCarIndex = index;
    document.getElementById("checkoutForm").style.display = "block";
    const car = getCars()[index];
    document.getElementById("rentalDaysGroup").style.display = car.serviceType==='rent'?"block":"none";
}

document.getElementById("checkoutBtn").addEventListener("click",()=>{
    const name = document.getElementById("userName").value.trim();
    const phone = document.getElementById("userPhone").value.trim();
    const address = document.getElementById("userAddress").value.trim();
    const rentalDays = document.getElementById("rentalDays").value.trim();
    const car = getCars()[selectedCarIndex];

    if(!name || !phone || (car.serviceType==='sale' && !address) || (car.serviceType==='rent' && !rentalDays)){
        alert("Please fill all required fields!"); return;
    }

    document.getElementById("checkoutSuccess").innerText = 
        `Successfully ${car.serviceType==='rent'?'rented':'bought'} ${car.name}!`;
    document.getElementById("checkoutForm").reset();
    selectedCarIndex = -1;
});
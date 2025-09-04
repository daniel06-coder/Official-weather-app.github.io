// const fetchProducts = async ()=>{

//     try {
//         const url = "https://api.openweathermap.org/data/3.0/onecall?lat=";
//         const res = await fetch(url)
//         console.log(res);
//         const data = await res.json()
//         console.log(data); 
//         displayProduct(data)   
//     } catch (error) {
//         alert(error)
//     }
// }

// const displayProduct = (products)=>{
//     console.log(products);
//     heading.textContent= products[0].title;
//     image.setAttribute('src', products[0].image)
//     pText.textContent = products[0].description
//     pText2.textContent = products[0].price
//     rate.textContent = products[0].rating.rate
//     count.textContent = products[0].rating.count

// }
// fetchProducts()
const city = document.querySelector('#city')
const temp = document.querySelector('#temp')


const apiKey = "edfeadfc31e2d6be1d5b87adce369f0b";
const apiUrl =
"https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";
const searchForm = document.querySelector("#search");
const cityElement = document.querySelector("#city");
const tempElement = document.querySelector("#temp");
const countryElement = document.querySelector("#country");
const videoElement = document.querySelector("#vid");
const weatherIcons = document.querySelector("#weather-icons");
const noNet = document.querySelector("#no-network");
const noNetOverlay = document.querySelector("#no-network-overlay");
const notify = document.getElementById("notify");

const countries = {
  AF: "Afghanistan",
  AL: "Albania",
  DZ: "Algeria",
  AD: "Andorra",
  AO: "Angola",
  AR: "Argentina",
  AM: "Armenia",
  AU: "Australia",
  AT: "Austria",
  AZ: "Azerbaijan",
  BH: "Bahrain",
  BD: "Bangladesh",
  BY: "Belarus",
  BE: "Belgium",
  BJ: "Benin",
  BO: "Bolivia",
  BR: "Brazil",
  BG: "Bulgaria",
  CA: "Canada",
  CL: "Chile",
  CN: "China",
  CO: "Colombia",
  CR: "Costa Rica",
  HR: "Croatia",
  CU: "Cuba",
  CY: "Cyprus",
  CZ: "Czech Republic",
  DK: "Denmark",
  EG: "Egypt",
  ES: "Spain",
  FI: "Finland",
  FR: "France",
  DE: "Germany",
  GH: "Ghana",
  GR: "Greece",
  HK: "Hong Kong",
  IN: "India",
  ID: "Indonesia",
  IR: "Iran",
  IQ: "Iraq",
  IE: "Ireland",
  IL: "Israel",
  IT: "Italy",
  JP: "Japan",
  KE: "Kenya",
  KR: "South Korea",
  LB: "Lebanon",
  LR: "Liberia",
  LY: "Libya",
  MY: "Malaysia",
  MX: "Mexico",
  MA: "Morocco",
  NL: "Netherlands",
  NG: "Nigeria",
  NO: "Norway",
  PK: "Pakistan",
  PH: "Philippines",
  PL: "Poland",
  PS: "Palestine",
  PT: "Portugal",
  QA: "Qatar",
  RO: "Romania",
  RU: "Russia",
  SA: "Saudi Arabia",
  ZA: "South Africa",
  ES: "Spain",
  SE: "Sweden",
  CH: "Switzerland",
  TR: "Turkey",
  UA: "Ukraine",
  AE: "United Arab Emirates",
  GB: "United Kingdom",
  US: "United States",
  VN: "Vietnam",
  ZW: "Zimbabwe",
};

noNetOverlay.addEventListener('click', (x)=>{
    x.classList.add('hidden')
})


const checkWeather = async (city) => {
    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        const data = await response.json();
        console.log(data);

        if (data.cod === "404" || data.cod === "400") {
          // Show
            notify.classList.remove("translate-x-full", "opacity-0");
            notify.classList.add("translate-x-0", "opacity-100");
            
            setTimeout(() => {
              // Hide after 3s
              notify.classList.remove("translate-x-0", "opacity-100");
              notify.classList.add("translate-x-full", "opacity-0");
            }, 3000);
            
            return;
        }

        cityElement.textContent = data.name;
        tempElement.textContent = Math.round(data.main.temp) + "°c";
        const countryCode = data.sys.country;
        countryElement.textContent = countries[countryCode];

        if (data.weather[0].main == "Clouds") {
          videoElement.src = " vid/cloudy-lap.mp4 ";
        } else if (data.weather[0].main == "Clear") {
          videoElement.src = " vid/clear-lap.mp4 ";
          weatherIcons.classList.remove("fa-cloud");
          weatherIcons.classList.add("fa-sun");
        } else if (data.weather[0].main == "Rain") {
          videoElement.src = " vid/rain-lap.mp4 ";
          weatherIcons.classList.remove("fa-cloud");
          weatherIcons.classList.add("fa-cloud-bolt");
        } else if (data.weather[0].main == "Drizzle") {
          videoElement.src = " vid/drizzle-lap.mp4 ";
          weatherIcons.classList.remove("fa-cloud");
          weatherIcons.classList.add("fa-cloud-rain");
        } else if (data.weather[0].main == "Mist") {
          videoElement.src = " vid/misty-lap.mp4 ";
          weatherIcons.classList.remove("fa-cloud");
          weatherIcons.classList.add("fa-smog");
        } else if (data.weather[0].main == "Fog") {
          videoElement.src = " vid/misty-lap.mp4 ";
          weatherIcons.classList.remove("fa-cloud");
          weatherIcons.classList.add("fa-smog");
        }
    } catch (error) {
        noNetOverlay.classList.remove("hidden");
        noNet.classList.remove("hidden");
        setTimeout(()=>{
            noNetOverlay.classList.add("hidden");
            noNet.classList.add("hidden");
        console.log("Time Out");
        }, 3000)
       
    }
    
  
};

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const currentWeather = searchForm.weather.value;
  checkWeather(currentWeather);
});





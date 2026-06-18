const API_KEY = "1146e363181847eabcf92425261506";
const city = document.querySelector(".city").textContent;

function isNight(hour) {

    return hour >= 18 || hour < 6;
}

function getIconEmoji(code, isNight) {
  if([1000].includes(code)) return isNight ? "🌙" : "☀";
  if([1003].includes(code)) return "⛅";
  if([1006, 1009].includes(code)) return "☁";
  if([1030, 1135, 1147].includes(code)) return "🌁";
  if([1063, 1150, 1153, 1180, 1183, 1240].includes(code)) return isNight ? "🌧" : "⛅";
  if([1186, 1189, 1192, 1195, 1243, 1246].includes(code)) return "🌦"
  if([1066, 1210, 1213, w1216, 1222, 1225, 1255, 1258].includes(code)) return "❄";
  if([1069, 1072, 1168, 1171, 1204, 1207, 1237, 1249, 1252, 1261, 1264].includes(code)) return "❄";
  if([1087, 1273, 1276, 1279, 1282].includes(code)) return "🚀"
}

function getWeatherByCity(city) {
  const URL = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=4`;
  fetch(URL)
    .then((res) => res.json())
    .then((data) => {
      // data dari API
        const location = data.location;
        const current = data.current;
        const forecast = data.forecast;


        // check kondisi malam
        const localHour = new Date(location.localtime).getHours();;
        const nightMode = isNight(localHour);
        const emoji = getIconEmoji(current.condition.code, nightMode);


      // diambil dari tag HTML
        const body = document.body;
        const card = document.querySelector(".weather-card");
        const sun = document.querySelector(".sun")
        const moon = document.querySelector(".moon")
        
        if (nightMode) {
          body.dataset.mode = "night";
          card.dataset.mode = "night";
          sun.style.display = "none";
          moon.style.display = "block";
        } else {
          body.dataset.mode = "day";
          card.dataset.mode = "day";
          sun.style.display = "block";
          moon.style.display = "none";
        }

        // Isi content card
        document.querySelector(".city").textContent = location.name;
        document.querySelector(".date").textContent = new Date().toLocaleDateString("id-Id", {
          weekday: "long",
          day: "numeric",
          month: "long",
        })
        document.querySelector(".humidity").textContent = `💧${current.humidity}%`;
        document.querySelector(".wind").textContent = `💨${current.wind_kph}km/h`;
        document.querySelector(".temperature").textContent = `${current.temp_c}°C`;

        document.querySelector(".weather-icon").textContent = emoji;

        updateForecast(forecast.forecastday.slice(1, 4), nightMode)

    })
    .catch((err) => {
      console.log(err);
    });
}


function updateForecast(days, nightMode) {
  const forecastItems = document.querySelectorAll(".forecast-item");
  days.forEach((day, index) => {
    const emoji = getIconEmoji(day.day.condition.code, nightMode);
    const label = new Date(day.date).toLocaleDateString("id-ID", {
      weekday: "long"
    }) 

    if(forecastItems[index]) {
      forecastItems[index].querySelector(".weather-day").textContent = label;
      forecastItems[index].querySelector(".weather-icon").textContent = emoji;
      forecastItems[index].querySelector(".temperature-card").textContent = `${day.day.avgtemp_c}°C`;
    }
  })
}

window.onload = () => {
  getWeatherByCity(city);
};

















// let bg = document.getElementById("bg");
// let isNight = false;

// function main() {
//   bg.style.backgroundImage = "url('./assets/night-mountain.png')";
//   isnight = false;
// }

// function validateFollower(followerNumber, param2) {
//     console.log(param2)
//     if (followerNumber >= 1000) {
//         alert("WOW");
//     } else if (result.followers <= 1000) {
//         alert("AH")
//     }

// }

// function changeBG() {
//   const API_URL = "https://api.github.com/users/deaafrizal";
// // const API_URL = "1146e363181847eabcf92425261506"
//   fetch(API_URL)
//     .then((response) => response.json())
//     .then((result) => validateFollower(result.followers, "ini data ke 2"));

//   bg.classList.add("animated");
//   console.log("GAMBAR BERUBAH");
//   if (isNight) {
//     bg.style.backgroundImage = "url('./assets/night-mountain.png')";
//     console.log("Background changed to night");
//   } else {
//     bg.style.backgroundImage = "url('./assets/day-mountain.png')";
//     console.log("Background changed to day");
//   }
//   isNight = !isNight;
// }

// window.onload = function () {
//   main();
// };

// // let username = prompt("Masukkan nama panggilan kamu: ");
// // let admin = username;
// // let admins = document.getElementsByClassName("admins");
// // admins[0].textContent = admin;

// // // let username = "Danarmas";
// // // let admin = alert(username);

var apiKey = "6c0e7a5fc8fc71966c8039698e87f517"

var btn = document.querySelector("#searchBtn")

btn.addEventListener("click", function(){
    var city = document.querySelector("#cityInput").value
    getWeather(city)
})
document.querySelector("#cityInput").addEventListener("keydown", function(e){
    if(e.key === "Enter"){
        var city = document.querySelector("#cityInput").value
        getWeather(city)
    }
})

async function getWeather(city){
    var response = await fetch("https://api.openweathermap.org/data/2.5/weather?q=" + city + "&appid=" + apiKey + "&units=metric")
    var data = await response.json()

    if(data.cod === "404"){
        document.querySelector("#errorMsg").classList.add("visible")    // ✅ ADDED
        document.querySelector("#result").classList.remove("visible")   // ✅ ADDED
        return
    }

    document.querySelector("#errorMsg").classList.remove("visible")    // ✅ ADDED
    document.querySelector("#result").classList.add("visible")         // ✅ ADDED

    document.querySelector("#cityName").textContent = data.name
    document.querySelector("#temperature").textContent = data.main.temp
    document.querySelector("#description").textContent = data.weather[0].description
    document.querySelector("#humidity").innerHTML = data.main.humidity + '<span>%</span>'           // ✅ CHANGED
    document.querySelector("#feelsLike").innerHTML = data.main.feels_like + '<span>°C</span>'      // ✅ ADDED
    document.querySelector("#tempMax").innerHTML = data.main.temp_max + '<span>°C</span>'          // ✅ ADDED
    document.querySelector("#tempMin").innerHTML = data.main.temp_min + '<span>°C</span>'          // ✅ ADDED

    var iconCode = data.weather[0].icon
    document.querySelector("#weatherIcon").src = "https://openweathermap.org/img/wn/" + iconCode + "@2x.png"
}
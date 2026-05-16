console.log("Working");
const apiKey = "8d86be893d2f42a188d131751260905";

const getWeather = async () => {
  const input = document.getElementById("bar");
  const cityName = input.value.trim();

  const weatherBox = document.querySelector(".weatherbox");
  const weatherDetails = document.querySelector(".weatherdetails");
  const notFound = document.querySelector(".notfound");

    if (cityName === "") {
      Swal.fire({
        icon: "warning",
        title: "Input Required",
        text: "Please enter a city name",
      });
      return;
    }

  const URL = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${cityName}`;

  try {
    const res = await fetch(URL);

    if (res.status === 401) {
      alert("Invalid API Key. Please check your OpenWeather API key");
    }

        if (!res.ok) {
      Swal.fire({
        icon: "error",
        title: "Oops! Location not found",
        text: "Please check the city name and try again.",
      });
      throw new Error("City not found");
    }

    if (res.status === 200) {
      Swal.fire({
        title: "Weather Api Called!",
        text: "Api brings data successfully!",
        icon: "success",
      });
    }

    const data = await res.json();
    console.log(data);

    weatherBox.style.display = "block";
    weatherDetails.style.display = "flex";
    notFound.style.display = "none";

    document.getElementById("temp").innerText =
      Math.round(data.current.temp_c) + "°C";
    document.getElementById("condition").innerText =
      data.current.condition.text;
    document.getElementById("humidity").innerText = data.current.humidity + "%";
    document.getElementById("wind").innerText = data.current.wind_kph + " km/h";

    const weatherIcon = document.getElementById("weather-icon");
    const condition = data.current.condition.text.toLowerCase();

    if (condition.includes("../clear")) {
      weatherIcon.src = "../clear.png";
    } else if (condition.includes("cloud")) {
      weatherIcon.src = "../cloud.png";
    } else if (condition.includes("mist")) {
      weatherIcon.src = "../mist.png";
    } else if (condition.includes("rain")) {
      weatherIcon.src = "../rain.png";
    } else {
      weatherIcon.src = "../cloud.png";
    }
  } catch (error) {
    console.log("Error occurred: ", error);

    weatherBox.style.display = "none";
    weatherDetails.style.display = "none";
    notFound.style.display = "block";
  }
};

document.getElementById("glass").addEventListener("click", getWeather);


// Endpoint open meteo api
const OPEN_METEO_API = "https://api.open-meteo.com/v1/forecast"

// Elementos del DOM
const btnObtenerUbicacion = document.querySelector("#btnObtenerUbicacion") // botón para obtener la ubi
const loadingLocation = document.querySelector("#loadingLocation") // div donde aparecerá el spinner
const errorLocation = document.querySelector("#errorLocation") // div de error si no obtenemos la ubi
const infoUbicacion = document.querySelector("#infoUbicacion") // div info de la ubi

const loadingWeather = document.querySelector("#loadingWeather") // div donde aparecerá el spinner
const errorWeather = document.querySelector("#errorWeather") // div de error del tiempo si no obtenemos la info
const weatherContainer = document.querySelector("#weatherContainer") // div info del tiempo

// Coordenadas
const latitudElement = document.querySelector("#latitud") // latitud
const longitudElement = document.querySelector("#longitud") // longitud
const precisionElement = document.querySelector("#precision") // precisión

// Tiempo actual
const weatherIcon = document.querySelector("#weatherIcon") // icono del tiempo que hace
const temperature = document.querySelector("#temperature") // temperatura
const weatherDescription = document.querySelector("#weatherDescription") // descripción del tiempo actual
const windSpeed = document.querySelector("#windSpeed") // viento
const humidity = document.querySelector("#humidity") // humedad
const cloudCover = document.querySelector("#cloudCover") // nubosidad
const apparentTemp = document.querySelector("#apparentTemp") // sensación térmica

// Pronóstico
const forecastContainer = document.querySelector("#forecastContainer") // div donde mostraremos el pronóstico

// ---------- Funciones Helpers ----------

// Mostrar/ocultar loading
function toggleLoading(loadingElement, show) {
  loadingElement.classList.toggle("hidden", !show)
}

// Mostrar error

function mostrarError(errorElement, mensaje) {
  errorElement.textContent = `${mensaje}`
  errorElement.classList.remove("hidden")

  setTimeout(() => {
    errorElement.classList.add("hidden")
  }, 5000)
}

// Obtener el icono según el código meteorológico
function obtenerIconoTiempo(weatherCode) {
  const weatherIcons = {
    0: "☀️", // Clear sky
    1: "🌤️", // Mainly clear
    2: "⛅", // Partly cloudy
    3: "☁️", // Overcast
    45: "🌫️", // Fog
    48: "🌫️", // Depositing rime fog
    51: "🌦️", // Drizzle: Light
    53: "🌦️", // Drizzle: Moderate
    55: "🌦️", // Drizzle: Dense
    61: "🌧️", // Rain: Slight
    63: "🌧️", // Rain: Moderate
    65: "🌧️", // Rain: Heavy
    71: "🌨️", // Snow fall: Slight
    73: "🌨️", // Snow fall: Moderate
    75: "🌨️", // Snow fall: Heavy
    77: "❄️", // Snow grains
    80: "🌦️", // Rain showers: Slight
    81: "🌧️", // Rain showers: Moderate
    82: "⛈️", // Rain showers: Violent
    85: "🌨️", // Snow showers: Slight
    86: "🌨️", // Snow showers: Heavy
    95: "⛈️", // Thunderstorm
    96: "⛈️", // Thunderstorm with hail
    99: "⛈️", // Thunderstorm with heavy hail
  }

  return weatherIcons[weatherCode] || "🌡️"
}

// Obtener descripción según código meteorológico

function obtenerDescripcionTiempo(weatherCode) {
  const descriptions = {
    0: "Cielo despejado",
    1: "Principalmente despejado",
    2: "Parcialmente nublado",
    3: "Nublado",
    45: "Niebla",
    48: "Niebla con escarcha",
    51: "Llovizna ligera",
    53: "Llovizna moderada",
    55: "Llovizna densa",
    61: "Lluvia ligera",
    63: "Lluvia moderada",
    65: "Lluvia intensa",
    71: "Nevada ligera",
    73: "Nevada moderada",
    75: "Nevada intensa",
    77: "Granizo",
    80: "Chubascos ligeros",
    81: "Chubascos moderados",
    82: "Chubascos violentos",
    85: "Nevadas ligeras",
    86: "Nevadas intensas",
    95: "Tormenta",
    96: "Tormenta con granizo",
    99: "Tormenta fuerte con granizo",
  }

  return descriptions[weatherCode] || "Desconocido"
}

// Formatear fecha a día de la semana

function formatearFecha(fecha) {
  const dias = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]
  const date = new Date(fecha)

  return dias[date.getDay()]
}

// ---------- GEOLOCALIZACIÓN ----------

/**
 * PASO 1: Obtener ubicación del usuario con navigator.geolocation
 */

function obtenerUbicacionGPS() {}

/**
 * PASO 2: Obtener nombre de la ubicación (ciudad, barrio) usando coordenadas
 * API: Nominatim (OpenStreetMap) - Reverse Geocoding
 */

function obtenerNombreUbicacion() {}

/**
 * PASO 3: Obtener datos del tiempo usando las coordenadas
 */

function obtenerTiempo() {}

/**
 * FUNCIÓN PRINCIPAL: Coordina geolocalización + nombre ubicación + API del tiempo
 */

function obtenerUbicacionYTiempo() {}

// ---------- RENDERIZADO ----------

/**
 * Renderizar los datos del tiempo en el DOM
 */

function renderizarTiempo() {}

/**
 * Renderizar el pronóstico de 5 días
 */

function renderizarPronostico() {}

// ---------- Eventos ----------

btnObtenerUbicacion.addEventListener("click", obtenerUbicacionYTiempo)

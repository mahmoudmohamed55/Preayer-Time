import { useEffect, useState } from "react";
import "./App.css";
import { cities } from "./Component/Cities";
import Preayer from "./Component/Preayer";
import Darkmode from "./Component/Mode";

function App() {
  const [time, setTime] = useState(new Date());
  const [data, setData] = useState([]);
  const [value, setValue] = useState(localStorage.getItem("city") || "cairo");

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem("city", value);
  }, [value]);

  useEffect(() => {
    fetch(
      `https://api.aladhan.com/v1/timingsByCity?city=${value}&country=Egypt&method=5`
    )
      .then((res) => res.json())
      .then((data) => setData(data.data.timings));
  }, [value]);

  const hour = time.getHours();
  const min = time.getMinutes();
  const sec = time.getSeconds();
  const date = time.toLocaleDateString();

  return (
    <div className="App flex flex-col bg-[url('/src/assets/bg.jpg')] bg-cover bg-center w-full h-screen p-5 gap-6 items-center justify-center relative">
      <button className="absolute top-10 right-10">
        <Darkmode />
      </button>

      <div className="watch text-center">
        <div className="clock text-white dark:text-gray-900 text-3xl sm:text-4xl md:text-5xl font-bold bg-black/30 dark:bg-gray-200/70 backdrop-blur-sm px-6 py-4 rounded-lg shadow-lg">
          {hour > 12 ? hour - 12 : hour === 0 ? 12 : hour}:
          {min < 10 ? `0${min}` : min}:{sec < 10 ? `0${sec}` : sec}{" "}
          {hour >= 12 ? "PM" : "AM"}
        </div>
      </div>

      <div className="container bg-background/50 dark:bg-gray-300 backdrop-blur-[3px] mx-auto p-5 rounded-xl shadow-xl w-full sm:w-4/5 md:w-2/3 lg:w-1/2">
        <div className="top-sec flex flex-col sm:flex-row items-center justify-between border-b border-gray-300 mb-4 gap-4">
          <div className="city text-center sm:text-right w-full sm:w-auto">
            <h2 className="text-white dark:text-gray-900 mb-2 text-lg sm:text-xl font-bold">
              اختر المدينة
            </h2>
            <select
              onChange={(e) => setValue(e.target.value)}
              name="city"
              id="city"
              value={value}
              className="bg-primary dark:bg-gray-300 mb-3 border border-amber-50/35 text-yellow-50 font-bold dark:text-gray-900 outline-0 py-2 px-4 rounded-md w-full sm:w-[200px]"
            >
              {cities.map((city) => (
                <option key={city.value} value={city.value}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>

          <div className="date text-center sm:text-right w-full sm:w-auto">
            <h2 className="text-white dark:text-gray-900 font-semibold mb-1">
              التاريخ
            </h2>
            <p className="text-white dark:text-gray-900 font-bold text-lg">
              {date}
            </p>
          </div>
        </div>

        <div className="bottom-sec grid grid-cols-2 sm:grid-cols-3 gap-4 text-center sm:text-right">
          <Preayer name="الفجر" time={data.Fajr} />
          <Preayer name="الظهر" time={data.Dhuhr} />
          <Preayer name="العصر" time={data.Asr} />
          <Preayer name="المغرب" time={data.Maghrib} />
          <Preayer name="العشاء" time={data.Isha} />
        </div>
      </div>
    </div>
  );
}

export default App;

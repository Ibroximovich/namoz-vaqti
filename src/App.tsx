import { useContext, useEffect, useState } from "react";
import axios from "axios";
import CustomSelect from "./components/CustomSelect";
import { Context } from "./context/Context";
import type { PrayerType } from "./@types";
import Prayertime from "./components/Prayertime";

function App() {
  const [priyTime, setPriyTime] = useState<PrayerType>();
  const [nowHour, setNowHour] = useState<string>("");
  const { regionName } = useContext(Context);

  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const data = `${year}-${month}-${day}`;

  useEffect(() => {
    if (!regionName) return;
    axios
      .get(
        `https://namoz-vaqtlari.more-info.uz:444/api/GetDailyPrayTimes/${regionName}/${data}`
      )
      .then((res) => {
        let priyTimeData = res.data.response;

        setPriyTime(priyTimeData);
      });
  }, [regionName, data]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");

      setNowHour(`${hours}:${minutes}:${seconds}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <header className="text-center mb-10 pt-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Namoz Vaqtlari
          </h1>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
            <p className="text-gray-600 text-lg">O'zbekiston bo'yicha</p>
            <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></div>
          </div>

          {regionName && (
            <div className="inline-block bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-full shadow-lg">
              <span className="font-semibold">Tanlangan hudud:</span>{" "}
              {regionName}
            </div>
          )}
        </header>

        {/* Main Content */}
        <main className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-6 md:p-8 ">
          {/* Date Display */}
          <div className="text-center mb-1">
            <div className="inline-block bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-6 py-3 rounded-2xl shadow-lg mb-6">
              <div className="flex items-center justify-center gap-2">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <span className="text-xl font-semibold">{data}</span>
              </div>
            </div>
          </div>
          <div
            className="relative w-[100px] h-[100px] rounded-[50%] border-[1px] flex items-center justify-center mx-auto
                border-amber-200
                bg-gradient-to-b from-amber-50 to-white
                shadow-[0_0_25px_rgba(245,158,11,0.2)]
                hover:shadow-[0_0_35px_rgba(245,158,11,0.3)]
                transition-all duration-500
                overflow-hidden
                before:absolute before:inset-[-20px] before:rounded-[50%]
                before:bg-[conic-gradient(from_0deg,transparent_0_340deg,#f59e0b_340deg_360deg)]
                before:animate-spin before:duration-3000"
          >
            {/* Islamic pattern overlay */}
            <div
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 20.5V40h-4V20.5H0v-4h16V0h4v16.5h16v4H20z' fill='%239C27B0' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`,
              }}
            ></div>

            {/* Inner circle */}
            <div className="absolute w-[90px] h-[90px] rounded-[50%] bg-white flex items-center justify-center">
              <span className="text-xl font-bold bg-gradient-to-r from-amber-600 to-amber-800 bg-clip-text text-transparent">
                {nowHour}
              </span>
            </div>

            {/* Crescent moon icon at top */}
            <div className="absolute top-1 left-1/2 -translate-x-1/2">
              <svg
                className="w-4 h-4 text-amber-500"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z" />
                <path d="M12 7c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm0 8c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3z" />
              </svg>
            </div>
          </div>

          {/* Select Component */}
          <div className="">
            <div className="max-w-md mx-auto">
              <div className="mb-4 text-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  Hududni tanlang
                </h2>
                <p className="text-gray-600">
                  Namoz vaqtlarini ko'rish uchun hududni tanlang
                </p>
              </div>
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-30"></div>
                <div className="relative bg-white rounded-xl shadow-lg p-1">
                  <CustomSelect />
                </div>
              </div>
            </div>
          </div>

          {/* Table Section */}
          <div className="mt-7 max-w-[100%]">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Bugungi Namoz Vaqtlari
              </h2>
              <p className="text-gray-600 mt-2">
                Quyidagi jadvalda bugungi namoz vaqtlari ko'rsatilgan
              </p>
            </div>
            <Prayertime priyTime={priyTime} />
          </div>
        </main>

        {/* Footer */}
        <footer className="text-center text-gray-600 py-4">
          <div className="flex items-center justify-center gap-2 mb-4">
            <svg
              className="w-5 h-5 text-blue-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                clipRule="evenodd"
              />
            </svg>
            <p>Aniq vaqtlar bilan</p>
          </div>
          <p className="text-sm">
            © {new Date().getFullYear()} Namoz Vaqtlari. Barcha huquqlar
            himoyalangan.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;

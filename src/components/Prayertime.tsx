import type { PrayerType } from "../@types";

const Prayertime = ({ priyTime }: { priyTime?: PrayerType }) => {
  const prayers = [
    { name: "Bomdod", time: priyTime?.bomdod },
    { name: "Quyosh", time: priyTime?.quyosh },
    { name: "Peshin", time: priyTime?.peshin },
    { name: "Asr", time: priyTime?.asr },
    { name: "Shom", time: priyTime?.shom },
    { name: "Xuftom", time: priyTime?.xufton },
  ];
  return priyTime ? (
    <div className=" flex flex-wrap gap-3 sm:flex-row justify-between items-center p-2">
      {prayers.map((item) => (
        <div className="w-[100px]  h-[100px] flex flex-col items-center justify-center rounded-[50%] border-[1px] border-gray-500">
          <strong className="text-[#1CC465] font-semibold text-[20px]">
            {item.name}
          </strong>
          <p>{item.time}</p>
        </div>
      ))}
    </div>
  ) : 
    <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl">
      <div className="inline-block p-6 bg-white rounded-full shadow-lg mb-6">
        <svg
          className="w-16 h-16 text-blue-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>
      <h3 className="text-2xl font-semibold text-gray-700 mb-3">
        Hudud tanlanmagan
      </h3>
      <p className="text-gray-600 max-w-md mx-auto">
        Namoz vaqtlarini ko'rish uchun yuqoridagi ro'yxatdan hududni tanlang
      </p>
    </div>
  
};

export default Prayertime;

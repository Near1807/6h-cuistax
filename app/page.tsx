import { Activity } from "react";
import { BasicCard } from "./composants/cards";
import { H1 } from "./composants/police";
import { GetFreeTimeSlot, submitSelectedSlots } from "./composants/db";

export default function Home() {
  return (
    <div className="grid grid-cols-3 grid-rows-4 min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <BasicCard className="col-span-1 col-start-2 row-span-2 row-start-2 flex flex-col justify-center items-center gap-6 p-8 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
        <a
          href="/inscriptions"
          className="w-full text-center px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-500 transition-colors duration-200"
        >
          data
        </a>
        <a
          href="/timeslots"
          className="w-full text-center px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-500 transition-colors duration-200"
        >
          Inscription
        </a>
      </BasicCard>
    </div>
  );
}

"use server";
import { Activity } from "react";
import { GetFreeTimeSlot, submitSelectedSlots } from "../composants/db";
import { db } from "@/db";
import { eq, notInArray } from "drizzle-orm";
import { ActivityTable } from "@/db/schema";

export default async function TimeSlots({
  searchParams,
}: {
  searchParams?: { activity?: string };
}) {
  const param = await searchParams;
  const selectedActivityId = param?.activity;

  const activities = await db.select().from(ActivityTable);
  const activity = await GetFreeTimeSlot(param?.activity);
  if (activity.length === 0) {
    return (
      <div className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
          Créneaux disponibles
        </h2>

        <form
          method="GET"
          className="flex flex-col sm:flex-row items-center gap-4 p-6 bg-white rounded-2xl shadow-lg w-full max-w-2xl mx-auto mb-8 border border-gray-200"
        >
          <select
            name="activity"
            className="flex-1 w-full sm:w-auto px-4 py-3 border-2 border-gray-300 rounded-xl bg-white text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-base"
            defaultValue={selectedActivityId ?? ""}
          >
            <option value="">Toutes les activités</option>
            {activities
              .sort((a, b) => a.description.localeCompare(b.description))
              .map((act) => (
                <option key={act.activity_id} value={act.activity_id}>
                  {act.description}
                </option>
              ))}
          </select>

          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Filtrer
          </button>
        </form>

        <div className="text-center p-12 text-gray-500 text-lg bg-white rounded-2xl shadow-md max-w-2xl mx-auto">
          <p className="font-semibold text-xl text-gray-700 mb-2">
            Aucun créneau disponible
          </p>
          <p className="text-sm text-gray-500">
            Il n'y a pas de créneaux disponibles pour cette activité pour le
            moment.
          </p>
        </div>
      </div>
    );
  }
  // Fetch descriptions for all activities in the results
  const activityDescriptions = await db
    .select({
      activity_id: ActivityTable.activity_id,
      description: ActivityTable.description,
    })
    .from(ActivityTable);

  const descriptionMap = new Map(
    activityDescriptions.map((act) => [act.activity_id, act.description]),
  );

  return (
    <div className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
        Créneaux disponibles
      </h2>
      <form
        method="GET"
        className="flex flex-col sm:flex-row items-center gap-4 p-6 bg-white rounded-2xl shadow-lg w-full max-w-2xl mx-auto mb-8 border border-gray-200"
      >
        <select
          name="activity"
          className="flex-1 w-full sm:w-auto px-4 py-3 border-2 border-gray-300 rounded-xl bg-white text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-base"
          defaultValue={selectedActivityId ?? ""}
        >
          <option value="">Toutes les activités</option>
          {activities
            .sort((a, b) => a.description.localeCompare(b.description))
            .map((act) => (
              <option key={act.activity_id} value={act.activity_id}>
                {act.description}
              </option>
            ))}
        </select>

        <button
          type="submit"
          className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          Filtrer
        </button>
      </form>
      <form action={submitSelectedSlots} className="max-w-4xl mx-auto">
        <p className="text-gray-600 text-center mb-6 text-sm md:text-base">
          Cochez les créneaux auxquels vous souhaitez vous inscrire
        </p>

        <div className="space-y-3 mb-8">
          {activity
            .sort((a, b) => {
              const nameCompare = (
                descriptionMap.get(a.activity) ?? ""
              ).localeCompare(descriptionMap.get(b.activity) ?? "");
              if (nameCompare !== 0) return nameCompare;
              return a.heure.localeCompare(b.heure);
            })
            .map((elem) => (
              <label
                key={elem.time_id}
                className="w-full rounded-xl bg-white hover:bg-blue-50 border-2 border-gray-200 hover:border-blue-400 grid grid-cols-12 gap-3 cursor-pointer p-4 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <div className="col-span-6 md:col-span-7 flex items-center justify-start pl-2">
                  <span className="font-semibold text-gray-800 text-sm md:text-base">
                    {descriptionMap.get(elem.activity)}
                  </span>
                </div>

                <div className="col-span-4 md:col-span-3 flex items-center justify-center">
                  <span className="text-gray-700 font-medium text-sm md:text-base bg-gray-100 px-3 py-1 rounded-lg">
                    {elem.heure}
                  </span>
                </div>

                <div className="col-span-2 flex justify-center items-center">
                  <input
                    type="checkbox"
                    name="timeSlots"
                    value={elem.time_id}
                    className="h-6 w-6 rounded-md border-2 border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500 cursor-pointer transition-all"
                  />
                </div>
              </label>
            ))}
        </div>

        <button
          type="submit"
          className="w-full max-w-md mx-auto block px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-bold text-lg hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          Valider mes inscriptions
        </button>
      </form>
      <p className="m-5 text-gray-600 text-center mb-6 text-sm md:text-base">
        (les stands complets ne sont plus affichés, attention cependant à ne pas
        vous inscrire plusieurs fois sur la même plage horaire)
      </p>
    </div>
  );
}

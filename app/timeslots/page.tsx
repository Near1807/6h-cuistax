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
      <div>
        <form
          method="GET"
          className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-gray-50 rounded-lg shadow-md w-full max-w-md mx-auto"
        >
          <select
            name="activity"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-800 focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
            defaultValue={selectedActivityId ?? ""}
          >
            <option value="">All activities</option>
            {activities.map((act) => (
              <option key={act.activity_id} value={act.activity_id}>
                {act.description}
              </option>
            ))}
          </select>

          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 transition-colors duration-200"
          >
            Filter
          </button>
        </form>
        <div className="p-8">No available time slots</div>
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
    <div>
      <form
        method="GET"
        className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-gray-50 rounded-lg shadow-md w-full max-w-md mx-auto"
      >
        <select
          name="activity"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-800 focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
          defaultValue={selectedActivityId ?? ""}
        >
          <option value="">All activities</option>
          {activities.map((act) => (
            <option key={act.activity_id} value={act.activity_id}>
              {act.description}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 transition-colors duration-200"
        >
          Filter
        </button>
      </form>

      <form action={submitSelectedSlots} className="min-h-screen">
        {activity.map((elem) => (
          <label
            key={elem.time_id}
            className="w-full h-15 rounded-sm bg-gray-100 hover:bg-gray-200 border border-gray-300 grid grid-cols-4 cursor-pointer mb-2 items-center"
          >
            <div className="col-span-1 flex justify-center">
              <input
                type="checkbox"
                name="timeSlots"
                value={elem.time_id}
                className="h-5"
              />
            </div>

            <div className="col-span-2 flex items-center justify-center">
              {descriptionMap.get(elem.activity)}
            </div>

            <div className="col-span-1 flex items-center justify-center">
              {elem.heure}
            </div>
          </label>
        ))}
        <button
          type="submit"
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-amber-400 center"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

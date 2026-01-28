"use server";
import { Activity } from "react";
import { BasicCard } from "../composants/cards";
import { H1 } from "../composants/police";
import { notInArray, eq, count } from "drizzle-orm";
import {
  DeleteAssignment,
  GetFreeTimeSlot,
  PhoneUser,
  submitSelectedSlots,
} from "../composants/db";
import { db } from "@/db";
import {
  ActivityTable,
  AssignementTable,
  TimeTable,
  UserTable,
} from "@/db/schema";

export default async function Inscription({
  searchParams,
}: {
  searchParams?: { phone?: string };
}) {
  const param = await searchParams;
  const phoneParam = (param?.phone ?? "").trim();
  const user = await PhoneUser(phoneParam);
  if (!user || user.length === 0) {
    return (
      <div>
        <form
          method="GET"
          className="flex flex-col sm:flex-row items-center gap-4 bg-gray-50 p-4 rounded-xl shadow-md"
        >
          <label htmlFor="phone" className="sr-only">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="text"
            placeholder="Enter phone number"
            defaultValue={phoneParam}
            required
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-800 focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
          />

          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-2 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-500 transition-colors duration-200"
          >
            Search
          </button>
        </form>
        <div>No user found for this phone number</div>
      </div>
    );
  }
  const user_id = user[0].user_id;
  const inscriptions = await db
    .select({
      assignement_id: AssignementTable.assignement_id,
      user_assigned: AssignementTable.user_assigned,
      time_id: TimeTable.time_id,
      activity_id: TimeTable.activity,
      heure: TimeTable.heure,
      user_needed: TimeTable.user_needed,
      activity_description: ActivityTable.description,
    })
    .from(AssignementTable)
    .leftJoin(TimeTable, eq(TimeTable.time_id, AssignementTable.time_slot))
    .leftJoin(ActivityTable, eq(ActivityTable.activity_id, TimeTable.activity))
    .where(eq(AssignementTable.user_assigned, user_id));
  return (
    <div className="w-full max-w-lg mx-auto p-4">
      <form
        method="GET"
        className="flex flex-col sm:flex-row items-center gap-4 bg-gray-50 p-4 rounded-xl shadow-md"
      >
        <label htmlFor="phone" className="sr-only">
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="text"
          placeholder="Enter phone number"
          defaultValue={phoneParam}
          required
          className="flex-1 px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-800 focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
        />

        <button
          type="submit"
          className="w-full sm:w-auto px-6 py-2 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-500 transition-colors duration-200"
        >
          Search
        </button>
      </form>
      {inscriptions.map((elem) => (
        <label
          key={elem.time_id}
          className="w-full rounded-lg bg-white shadow-sm hover:shadow-md border border-gray-200 grid grid-cols-4 items-center p-4 gap-2 cursor-pointer transition-all duration-200"
        >
          {/* Description */}
          <div className="col-span-2 flex items-center justify-start text-gray-800 font-medium">
            {elem.activity_description}
          </div>

          {/* Heure */}
          <div className="col-span-1 flex items-center justify-center text-gray-600 font-semibold">
            {elem.heure}
          </div>

          {/* Delete button */}
          <div className="col-span-1 flex items-center justify-center">
            <form action={DeleteAssignment}>
              <input
                name="user"
                type="number"
                hidden
                defaultValue={elem.user_assigned ?? 0}
              />
              <input
                name="timeslot"
                type="number"
                hidden
                defaultValue={elem.time_id ?? 0}
              />
              <input
                name="phone"
                type="text"
                hidden
                defaultValue={phoneParam ?? 0}
              />
              <button
                type="submit"
                className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors duration-150"
              >
                Delete
              </button>
            </form>
          </div>
        </label>
      ))}
    </div>
  );
}

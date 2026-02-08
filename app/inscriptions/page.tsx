"use server";
import { Activity } from "react";
import { BasicCard } from "../composants/cards";
import { H1 } from "../composants/police";
import { notInArray, eq, count } from "drizzle-orm";
import {
  DeleteAssignment,
  GetFreeTimeSlot,
  passwordUser,
  submitSelectedSlots,
} from "../composants/db";
import { db } from "@/db";
import {
  ActivityTable,
  AssignementTable,
  TimeTable,
  UserTable,
} from "@/db/schema";
import { Alert } from "../composants/alert";

export default async function Inscription({
  searchParams,
}: {
  searchParams?: { password?: string };
}) {
  const param = await searchParams;
  const passwordParam = param?.password ?? "";
  const user = await passwordUser(passwordParam);
  if (!user || user.length === 0) {
    return (
      <div className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
          Mes inscriptions
        </h2>
        <p className="text-gray-600 text-center mb-8 text-sm md:text-base">
          Entrez votre mot de passe pour consulter vos créneaux
        </p>

        <form
          method="GET"
          className="flex flex-col sm:flex-row items-center gap-4 p-6 bg-white rounded-2xl shadow-lg w-full max-w-2xl mx-auto mb-8 border border-gray-200"
        >
          <label htmlFor="phone" className="sr-only">
            Mot de Passe
          </label>
          <input
            id="password"
            name="password"
            placeholder="Mot de passe"
            defaultValue={passwordParam}
            required
            className="flex-1 w-full sm:w-auto px-4 py-3 border-2 border-gray-300 rounded-xl bg-white text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-base"
          />

          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Rechercher
          </button>
        </form>

        <div className="text-center p-12 text-gray-500 text-lg bg-white rounded-2xl shadow-md max-w-2xl mx-auto">
          <div className="text-6xl mb-4">🔍</div>
          <p className="font-semibold text-xl text-gray-700 mb-2">
            Aucune inscription trouvée
          </p>
          <p className="text-sm text-gray-500">
            Aucun utilisateur n'est enregistré avec ce numéro de Mot de Passe.
          </p>
        </div>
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
    <div className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
        Mes inscriptions
      </h2>
      <p className="text-gray-600 text-center mb-8 text-sm md:text-base">
        Entrez votre mot de passe pour consulter vos créneaux
      </p>

      <form
        method="GET"
        className="flex flex-col sm:flex-row items-center gap-4 p-6 bg-white rounded-2xl shadow-lg w-full max-w-2xl mx-auto mb-8 border border-gray-200"
      >
        <label htmlFor="phone" className="sr-only">
          Mot de Passe
        </label>
        <input
          id="password"
          name="password"
          placeholder="Mot de passe"
          defaultValue={passwordParam}
          required
          className="flex-1 w-full sm:w-auto px-4 py-3 border-2 border-gray-300 rounded-xl bg-white text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-base"
        />

        <button
          type="submit"
          className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          Rechercher
        </button>
      </form>

      <div className="max-w-4xl mx-auto">
        <p className="text-gray-600 text-center mb-6 text-sm md:text-base">
          Vos créneaux réservés ({inscriptions.length})
        </p>
        <Alert param={param}></Alert>
        <div className="space-y-3">
          {inscriptions
            .sort((a, b) => {
              const nameCompare = (a.activity_description ?? "").localeCompare(
                b.activity_description ?? "",
              );
              if (nameCompare !== 0) return nameCompare;
              return (a.heure ?? "").localeCompare(b.heure ?? "");
            })
            .map((elem, index) => (
              <div
                key={index}
                className="w-full rounded-xl bg-white hover:bg-red-50 border-2 border-gray-200 hover:border-red-300 grid grid-cols-12 gap-3 p-4 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                {/* Description */}
                <div className="col-span-6 md:col-span-7 flex items-center justify-start pl-2">
                  <span className="font-semibold text-gray-800 text-sm md:text-base">
                    {elem.activity_description}
                  </span>
                </div>

                {/* Heure */}
                <div className="col-span-4 md:col-span-3 flex items-center justify-center">
                  <span className="text-gray-700 font-medium text-sm md:text-base bg-gray-100 px-3 py-1 rounded-lg">
                    {elem.heure}
                  </span>
                </div>

                {/* Delete button */}
                <div className="col-span-2 flex items-center justify-center">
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
                      id="password"
                      name="password"
                      hidden
                      value={passwordParam}
                      placeholder="Mot de passe"
                    />
                    <button
                      type="submit"
                      className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-200 shadow-sm hover:shadow-md"
                      title="Supprimer ce créneau"
                    >
                      Supprimer
                    </button>
                  </form>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

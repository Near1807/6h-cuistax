"use server";

import { db } from "@/db";
import { AssignementTable, TimeTable, UserTable } from "@/db/schema";
import { notInArray, eq, count, and } from "drizzle-orm";
import { redirect } from "next/navigation";

export async function GetFreeTimeSlot(parametre?: string) {
  // Get all time slots with their assignment counts

  const activityId =
    parametre && parametre.trim() !== "" && !isNaN(Number(parametre))
      ? Number(parametre)
      : undefined;

  let slotsWithCounts;
  if (activityId === undefined) {
    slotsWithCounts = await db
      .select({
        time_id: TimeTable.time_id,
        activity: TimeTable.activity,
        heure: TimeTable.heure,
        user_needed: TimeTable.user_needed,
        assigned_count: count(AssignementTable.assignement_id),
      })
      .from(TimeTable)
      .leftJoin(
        AssignementTable,
        eq(TimeTable.time_id, AssignementTable.time_slot),
      )
      .groupBy(
        TimeTable.time_id,
        TimeTable.activity,
        TimeTable.heure,
        TimeTable.user_needed,
      );
  } else {
    slotsWithCounts = await db
      .select({
        time_id: TimeTable.time_id,
        activity: TimeTable.activity,
        heure: TimeTable.heure,
        user_needed: TimeTable.user_needed,
        assigned_count: count(AssignementTable.assignement_id),
      })
      .from(TimeTable)
      .leftJoin(
        AssignementTable,
        eq(TimeTable.time_id, AssignementTable.time_slot),
      )
      .where(eq(TimeTable.activity, activityId))
      .groupBy(
        TimeTable.time_id,
        TimeTable.activity,
        TimeTable.heure,
        TimeTable.user_needed,
      );
  }

  // Filter where assigned_count < user_needed
  return slotsWithCounts.filter(
    (slot) => slot.assigned_count < slot.user_needed,
  );
}

export async function submitSelectedSlots(formData: FormData) {
  const selectedIds = formData.getAll("timeSlots");
  redirect(`/register?ids=${selectedIds}`);
}

export async function GetUser() {
  return await db.select().from(UserTable);
}

export async function ValidateSelection(formData: FormData) {
  const nom = formData.get("nom") as string;
  const prenom = formData.get("prenom") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  const idsString = formData.get("ids") as string;
  const timeSlots = idsString.split(",").map(Number);
  const users = await GetUser();
  if (users.find((user) => user.phone === phone)) {
    const result = await db
      .select({ user_id: UserTable.user_id })
      .from(UserTable)
      .where(eq(UserTable.phone, phone));
    const user_id = result[0].user_id;
    for (const elem of timeSlots) {
      await db.insert(AssignementTable).values({
        time_slot: elem,
        user_assigned: user_id,
      });
    }
    redirect(`/thanks`);
  } else {
    // Create new user
    const [newUser] = await db
      .insert(UserTable)
      .values({
        name: nom,
        first_name: prenom,
        email: email,
        phone: phone,
      })
      .returning();
    const user_id = newUser.user_id;

    // Create assignments with new user's ID
    for (const elem of timeSlots) {
      await db.insert(AssignementTable).values({
        time_slot: elem,
        user_assigned: newUser.user_id,
      });
    }
    redirect(`/thanks`);
  }
}

export async function PhoneUser(param: string) {
  return await db
    .select({ user_id: UserTable.user_id })
    .from(UserTable)
    .where(eq(UserTable.phone, param));
}

export async function DeleteAssignment(formData: FormData) {
  const user_id = Number(formData.get("user"));
  const time_slot = Number(formData.get("timeslot"));
  const phone = String(formData.get("phone"));
  await db
    .delete(AssignementTable)
    .where(
      and(
        eq(AssignementTable.time_slot, time_slot),
        eq(AssignementTable.user_assigned, user_id),
      ),
    );
  redirect(`/inscriptions?phone=${phone}`);
}

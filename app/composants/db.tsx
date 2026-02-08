"use server";

import { db } from "@/db";
import { AssignementTable, TimeTable, UserTable } from "@/db/schema";
import { notInArray, eq, count, and } from "drizzle-orm";
import { redirect } from "next/navigation";
import { sendMail } from "./emails";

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
  if (selectedIds.length === 0) {
    return;
  }
  redirect(`/register?ids=${selectedIds}`);
}

export async function GetUser() {
  return await db.select().from(UserTable);
}

export async function ValidateSelection(formData: FormData) {
  const nom = formData.get("nom") as string;
  const prenom = formData.get("prenom") as string;
  const email = formData.get("email") as string;
  const phoneRaw = formData.get("phone") as string;
  const password = formData.get("password") as string;
  const phone = phoneRaw.replace(/\D/g, "");
  const idsString = formData.get("ids") as string;
  const timeSlots = idsString.split(",").map(Number);
  const users = await GetUser();
  if (users.find((user) => user.password === password)) {
    const result = await db
      .select({ user_id: UserTable.user_id })
      .from(UserTable)
      .where(eq(UserTable.password, password));
    const user_id = result[0].user_id;
    for (const elem of timeSlots) {
      await db.insert(AssignementTable).values({
        time_slot: elem,
        user_assigned: user_id,
      });
    }
    await sendMail(email, nom, prenom, phone, idsString);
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
        password: password,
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

export async function passwordUser(param: string) {
  return await db
    .select({ user_id: UserTable.user_id })
    .from(UserTable)
    .where(eq(UserTable.password, param));
}

export async function DeleteAssignment(formData: FormData) {
  const user_id = Number(formData.get("user"));
  const time_slot = Number(formData.get("timeslot"));
  const password = String(formData.get("password"));

  console.log("DeleteAssignment called", { user_id, time_slot, password });

  await db
    .delete(AssignementTable)
    .where(
      and(
        eq(AssignementTable.time_slot, time_slot),
        eq(AssignementTable.user_assigned, user_id),
      ),
    );

  console.log("Delete done, redirecting...");

  redirect(`/inscriptions?password=${password}&deleted=true`);
}

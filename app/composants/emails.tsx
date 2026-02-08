"use server";
import nodemailer from "nodemailer";
import { db } from "@/db";
import { TimeTable, ActivityTable, AssignementTable } from "@/db/schema";
import { inArray, eq } from "drizzle-orm";

export async function sendMail(
  email: string,
  nom: string,
  prenom: string,
  phone: string,
  ids: string,
) {
  // Configuration du transporteur Gmail
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  // Récupérer les créneaux avec leurs activités
  const slotIds = ids.split(",").map(Number);

  const selectedSlots = await db
    .select({
      time_id: TimeTable.time_id,
      heure: TimeTable.heure,
      activityName: ActivityTable.name,
      activityDescription: ActivityTable.description,
    })
    .from(TimeTable)
    .innerJoin(ActivityTable, eq(TimeTable.activity, ActivityTable.activity_id))
    .where(inArray(TimeTable.time_id, slotIds));

  // Formater les créneaux pour l'email
  const creneauxHTML = selectedSlots
    .map(
      (slot) => `
      <li style="padding: 12px; background: white; margin: 8px 0; border-radius: 6px; border-left: 4px solid #2563eb;">
        <div style="font-weight: bold; color: #1f2937;">🕐 ${slot.heure}</div>
        <div style="color: #2563eb; margin-top: 4px;">📌 ${slot.activityName}</div>
        <div style="color: #6b7280; font-size: 14px; margin-top: 4px;">${slot.activityDescription}</div>
      </li>
    `,
    )
    .join("");

  try {
    const info = await transporter.sendMail({
      from: `"6h CUISTAX" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: "Confirmation d'inscription - 6H CUISTAX",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0;">6H CUISTAX</h1>
            <p style="color: white; margin: 10px 0 0 0;">Confirmation d'inscription</p>
          </div>
          
          <div style="background: #f9fafb; padding: 30px; border-radius: 0 0 12px 12px;">
            <h2 style="color: #1f2937; margin-top: 0;">Bonjour ${prenom} ${nom} ! 👋</h2>
            <p style="color: #4b5563;">Votre inscription a bien été confirmée.</p>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #1f2937;">📋 Vos informations</h3>
              <p style="margin: 5px 0; color: #4b5563;"><strong>Email:</strong> ${email}</p>
              <p style="margin: 5px 0; color: #4b5563;"><strong>Téléphone:</strong> ${phone}</p>
            </div>

            <div style="background: #eff6ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #2563eb;">📅 Vos créneaux confirmés</h3>
              <ul style="list-style: none; padding: 0; margin: 10px 0;">
                ${creneauxHTML}
              </ul>
            </div>
            
            <p style="color:#4b5563;">Merci pour votre participation ! 🎉</p>
            <p style="color:#4b5563;">
              Pour modifier votre réservation, cliquez sur le lien ci-dessous :
            </p>
            <p>
              <a href="https://app-image-latest-4t7l.onrender.com/" 
                target="_blank"
                style="color:#2563eb; text-decoration:underline;">
                Modifier ma réservation
              </a>
            </p>


            <p style="color: #9ca3af; font-size: 14px; margin-top: 30px;"><em>L'équipe 6h cuistax</em></p>
          </div>
        </div>
      `,
    });

    return { success: true, data: info };
  } catch (error) {
    console.error("Erreur lors de l'envoi:", error);
    return { success: false, error };
  }
}

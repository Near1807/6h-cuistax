import Image from "next/image";
import { BasicCard } from "./composants/cards";

export default function Home() {
  return (
    <div className="flex justify-center min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 md:p-8">
      <div className="w-full max-w-3xl space-y-6">
        {/* ===== CARTE PRINCIPALE ===== */}
        <BasicCard className="flex flex-col gap-6 p-6 md:p-10 bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-indigo-100">
          {/* TITRE */}
          <h1 className="text-3xl md:text-4xl font-bold text-center text-indigo-900">
            Aidants 6HCUISTAX – 4 avril 2026
          </h1>

          {/* LOGO */}
          <div className="flex justify-center">
            <Image
              src="/LOGO_6HCUISTAX-01.png"
              alt="Logo 6H Cuistax"
              width={320}
              height={320}
              className="drop-shadow"
            />
          </div>

          {/* TEXTE */}
          <div className="space-y-4 text-sm md:text-base leading-relaxed text-gray-800">
            <p>
              Chers parents, chers parents d'anciens animés/animateurs, chers
              amis,
            </p>

            <p>
              Pour la 36ème année consécutive, l’Unité Scoute St Étienne – « La
              Pomme » organise
              <strong> le samedi 04 avril</strong> prochain les traditionnelles
              <strong> 6h cuistax</strong> de Braine-l’Alleud à l’Institut
              Vallée Bailly.
            </p>

            <p>
              Pour que cette journée soit la plus belle possible pour les
              quelque
              <strong> 1000 jeunes inscrits</strong>, nous avons besoin de votre
              aide :
            </p>

            <ol className="list-decimal ml-6 space-y-1 text-gray-800">
              <li>Contrôle de l’entrée du site</li>
              <li>Hot dog et hamburgers</li>
              <li>Boissons et fruits</li>
              <li>Pop-corn</li>
              <li>Maquillage (simple)</li>
              <li>Commissaire de course</li>
              <li>Stand réparation cuistax</li>
              <li>Stand infirmerie</li>
              <li>Photographe</li>
              <li>Animations jeux médiévaux</li>
            </ol>

            <p className="font-medium">
              Que ce soit pour une heure, une demi-journée ou la journée
              complète, votre aide est la bienvenue ❤️
            </p>

            <p>
              Vous voulez changer votre inscription ? → cliquez sur{" "}
              <strong>“Voir mes inscriptions”</strong>.
            </p>

            <p>
              Quelques jours avant le grand jour, nous vous enverrons un mail
              récapitulatif.
            </p>

            <p className="font-semibold text-indigo-700">
              Contact : 6hcuistax@8rp.be
            </p>
          </div>

          {/* IMAGE EVENT */}
          <div className="flex justify-center">
            <Image
              src="/IMG_6hcuistax_entête.JPG"
              alt="Photo cuistax"
              width={900}
              height={400}
              className="rounded-xl shadow-lg"
            />
          </div>
        </BasicCard>

        {/* ===== CARTE ACTIONS ===== */}
        <BasicCard className="flex flex-col gap-4 p-6 bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-indigo-100">
          <a href="/timeslots" className="w-full group">
            <div
              className="text-center px-6 py-5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold text-lg
              hover:from-green-600 hover:to-emerald-700 transform group-hover:scale-[1.02] transition-all duration-200 shadow-lg"
            >
              <span>S'inscrire à des créneaux</span>

              <p className="text-sm font-normal text-green-100 mt-1">
                Choisir mes plages horaires disponibles
              </p>
            </div>
          </a>

          <a href="/inscriptions" className="w-full group">
            <div
              className="text-center px-6 py-5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-semibold text-lg
              hover:from-blue-600 hover:to-indigo-700 transform group-hover:scale-[1.02] transition-all duration-200 shadow-lg"
            >
              <span>Voir mes inscriptions</span>

              <p className="text-sm font-normal text-blue-100 mt-1">
                Consulter et modifier mes créneaux
              </p>
            </div>
          </a>
        </BasicCard>
      </div>
    </div>
  );
}

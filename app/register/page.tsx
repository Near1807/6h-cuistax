import { BasicCard } from "../composants/cards";
import { ValidateSelection } from "../composants/db";
import { Button, Divider, Input } from "../composants/form";

export default async function register({
  searchParams,
}: {
  searchParams: Promise<{ ids?: string }>;
}) {
  const params = await searchParams;
  const idsString = params.ids;
  const TimeSlots = idsString?.split(",").map(Number);
  return (
    <div className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
      <BasicCard className="w-full max-w-2xl p-8 md:p-12 bg-white rounded-3xl shadow-2xl border border-gray-200">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 text-center">
          Confirmer votre inscription
        </h2>
        <p className="text-gray-600 text-center mb-8 text-sm md:text-base">
          Remplissez vos informations pour finaliser votre inscription aux
          créneaux sélectionnés
        </p>

        <form className="space-y-6" action={ValidateSelection}>
          <input type="hidden" name="ids" value={idsString} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              name="nom"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl bg-white text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-base"
            >
              Nom
            </Input>
            <Input
              name="prenom"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl bg-white text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-base"
            >
              Prénom
            </Input>
          </div>

          <div className="border-t border-gray-200 my-6"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              name="email"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl bg-white text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-base"
            >
              E-mail
            </Input>
            <Input
              name="phone"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl bg-white text-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-base"
            >
              Téléphone
            </Input>
          </div>
          <div className="border-t border-gray-200 my-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-1 gap-4 justify-items-center">
            <Input
              name="password"
              className="w-full md:w-1/2 px-4 py-3 border-2 border-gray-300 rounded-xl bg-white text-gray-800 
               focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-base"
            >
              Mot de Passe
            </Input>
          </div>
          <div className="flex justify-center pt-4">
            <Button className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-bold text-lg hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl">
              Confirmer mon inscription
            </Button>
          </div>
        </form>
      </BasicCard>
    </div>
  );
}

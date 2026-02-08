export default function ThankYouPage() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 md:p-8">
      <div className="bg-white rounded-3xl shadow-2xl p-12 md:p-16 text-center max-w-2xl border border-gray-200">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600">
          Inscription confirmée !
        </h1>
        <p className="text-gray-700 text-lg md:text-xl mb-8">
          Le Staff d'unité vous remercie pour votre participation
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/timeslots"
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Ajouter d'autres créneaux
          </a>
          <a
            href="/inscriptions"
            className="px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            Voir mes inscriptions
          </a>
        </div>
      </div>
    </div>
  );
}

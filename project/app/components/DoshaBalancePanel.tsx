"use client";

export default function DoshaBalancePanel() {
  return (
    <div className="bg-green-100 rounded-lg p-4 sm:p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-3 sm:mb-4">Dosha Balance</h3>
      <div className="flex items-center justify-center mb-3 sm:mb-4">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 sm:border-8 border-gray-300 flex items-center justify-center">
          <div className="text-center">
            <div className="text-xs sm:text-sm text-gray-600">Loading...</div>
          </div>
        </div>
      </div>
      <p className="text-center text-gray-700 text-xs sm:text-sm">
        No Assessment Yet<br />
        We don&apos;t have assessment data for<br />
        you. Please complete assessment to see<br />
        your Ayurvedic body constitution.
      </p>
    </div>
  );
}
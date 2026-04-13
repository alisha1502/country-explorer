// [name] is the dynamic segment → /country/India, /country/France

import Image from "next/image";
import Link from "next/link";

async function getCountry(name) {
const decoded = decodeURIComponent(name);
  const res = await fetch(
    `https://restcountries.com/v3.1/name/${decoded}`
  );
  if (!res.ok) throw new Error("Country not found");
  const data = await res.json();
  const exact = data.find(
    (c) => c.name.common.toLowerCase() === decoded.toLowerCase()
  );

  return exact || data[0]; // fallback to data[0] if no exact match
}

// SEO — Dynamic metadata per page!
export async function generateMetadata({ params }) {
  const { name } = await params;  // ← await params
  return {
    title: `${name} | Country Explorer`,
    description: `Learn about ${name} — population, capital, languages and more.`,
  };
}

export default async function CountryPage({ params }) {
  const { name } = await params;
  const country = await getCountry(name);

  const languages = country.languages
    ? Object.values(country.languages).join(", ")
    : "N/A";

  const currencies = country.currencies
    ? Object.values(country.currencies)
        .map((c) => `${c.name} (${c.symbol})`)
        .join(", ")
    : "N/A";

  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      
      {/* Back Button */}
      <Link
        href="/"
        className="inline-block mb-8 bg-white dark:bg-gray-700 dark:text-gray-200 px-5 py-2 rounded shadow text-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 transition"
      >
        ← Back to All Countries
      </Link>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 flex flex-col md:flex-row gap-10">
        
        {/* Flag */}
        <div className="relative w-full md:w-1/2 h-64 rounded-xl overflow-hidden shadow">
          <Image
            src={country.flags.svg}
            alt={`Flag of ${country.name.common}`}
            fill
            className="object-cover"
          />
        </div>

        {/* Details */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            {country.name.common}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mb-6">{country.name.official}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
            <Detail label="🏙️ Capital" value={country.capital?.[0]} />
            <Detail label="🌍 Region" value={country.region} />
            <Detail label="🗺️ Subregion" value={country.subregion} />
            <Detail label="👥 Population" value={country.population.toLocaleString()} />
            <Detail label="📐 Area" value={`${country.area?.toLocaleString()} km²`} />
            <Detail label="🗣️ Languages" value={languages} />
            <Detail label="💰 Currencies" value={currencies} />
            <Detail label="🚗 Drives on" value={country.car?.side} />
          </div>
        </div>
      </div>
    </main>
  );
}

// Small reusable component
function Detail({ label, value }) {
  return (
    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
    <span className="font-semibold text-gray-800 dark:text-gray-200">{label}:</span>{" "}
    <span className="text-gray-600 dark:text-gray-300">{value || "N/A"}</span>
    </div>
  );
}
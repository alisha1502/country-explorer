// Server Component — fetches data at build time (SSG)

import CountryCard from "@/components/CountryCard";
import SearchFilter from "@/components/SearchFilter";

async function getCountries() {
  const res = await fetch("https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital", {
    next: { revalidate: 86400 }, // Cache for 24 hours (ISR)
  });

  if (!res.ok) throw new Error("Failed to fetch countries");

  const data = await res.json();
  return data.sort((a, b) => a.name.common.localeCompare(b.name.common));
}

export default async function Home() {
  const countries = await getCountries();

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-200 mb-6">
        Explore {countries.length} Countries
      </h2>
      {/* <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {countries.map((country) => (
          <CountryCard key={country.name.common} country={country} />
        ))}
      </div> */}
      <SearchFilter countries={countries} />
    </main>
  );
}
import Image from "next/image";
import Link from "next/link";

export default function CountryCard({ country }) {
  return (
    <Link href={`/country/${encodeURIComponent(country.name.common)}`}>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition-shadow duration-300 overflow-hidden cursor-pointer h-full">
        
        {/* Flag Image */}
        <div className="relative w-full h-44">
          <Image
            src={country.flags.svg}
            alt={`Flag of ${country.name.common}`}
            fill
            className="object-cover"
            loading="lazy"
          />
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-2">
            {country.name.common}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            <span className="font-medium">Population:</span>{" "}
            {country.population.toLocaleString()}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            <span className="font-medium">Region:</span> {country.region}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            <span className="font-medium">Capital:</span>{" "}
            {country.capital?.[0] || "N/A"}
          </p>
        </div>
      </div>
    </Link>
  );
}
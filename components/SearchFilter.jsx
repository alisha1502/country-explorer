"use client"   // ← Makes this a Client Component
               // useState, useEffect, events work here

import { useState } from "react";
import CountryCard from "./CountryCard";

// List of regions for the filter dropdown
const REGIONS = ["All", "Africa", "Americas", "Asia", "Europe", "Oceania"];

export default function SearchFilter({ countries }) {
  // countries prop comes from Server Component (page.js)

  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("All");

  console.log("I am a client component!"); // ← will show in BROWSER devtools ✅

  // Filter logic — runs every render
  const filtered = countries.filter((country) => {
    const matchesSearch = country.name.common
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesRegion =
      region === "All" ? true : country.region === region;

    return matchesSearch && matchesRegion;
  });

  return (
    <div>
      {/* ── Search & Filter Controls ── */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        
        {/* Search Input */}
        <input
          type="text"
          placeholder="🔍 Search for a country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"

        />

        {/* Region Dropdown */}
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white dark:bg-gray-700 dark:text-white"
        >
          {REGIONS.map((r) => (
            <option key={r} value={r}>
              {r === "All" ? "🌐 Filter by Region" : r}
            </option>
          ))}
        </select>
      </div>

      {/* ── Results Count ── */}
      <p className="text-gray-500 text-sm mb-6">
        Showing <span className="font-semibold text-blue-600">{filtered.length}</span> countries
        {search && <span> for "<strong>{search}</strong>"</span>}
        {region !== "All" && <span> in <strong>{region}</strong></span>}
      </p>

      {/* ── No Results State ── */}
      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">🌍</p>
          <p className="text-gray-500 text-xl">No countries found</p>
          <p className="text-gray-400 text-sm mt-2">Try a different search or region</p>
        </div>
      )}

      {/* ── Country Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((country) => (
          <CountryCard key={country.name.common} country={country} />
        ))}
      </div>
    </div>
  );
}
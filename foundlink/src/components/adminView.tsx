
"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function AdminView() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [items, setItems] = useState<any[]>([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  // Sorting state
  const [sortOrder, setSortOrder] = useState("newest");

  const role = (session?.user as any)?.role;

  const uniqueCities = [
    ...new Set(items.map((i) => i.city).filter(Boolean)),
  ];

  const uniqueCategories = [
    ...new Set(items.map((i) => i.category).filter(Boolean)),
  ];

  // Fetch items from database
  const fetchItems = async (searchText = "") => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/adminView", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ search: searchText }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unauthorized or failed");
      }

      setItems(data);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (status === "authenticated") {
      fetchItems("");
    }
  }, [status]);

  // Edit item
  const handleEdit = (id: string) => {
    router.push(`/editItem/${id}`);
  };

  // Handle filter checkboxes
  const handleCheckboxChange = (
    value: string,
    selected: string[],
    setSelected: React.Dispatch<React.SetStateAction<string[]>>,
  ) => {
    if (selected.includes(value)) {
      setSelected(selected.filter((v) => v !== value));
    } else {
      setSelected([...selected, value]);
    }
  };

  // Filter and sort items
  const filteredItems = items
    .filter((item) => {
      const cityMatch =
        selectedCities.length === 0 ||
        selectedCities.includes(item.city);

      const categoryMatch =
        selectedCategories.length === 0 ||
        selectedCategories.includes(item.category);

      return cityMatch && categoryMatch;
    })
    .sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();

      // Items without valid dates appear last
      if (isNaN(dateA) && isNaN(dateB)) return 0;
      if (isNaN(dateA)) return 1;
      if (isNaN(dateB)) return -1;

      return sortOrder === "newest"
        ? dateB - dateA
        : dateA - dateB;
    });

  // Search items
  const handleSearch = () => {
    fetchItems(search);
  };

  // Clear search, filters and sorting
  const handleClear = () => {
    setSearch("");
    setSelectedCities([]);
    setSelectedCategories([]);
    setSortOrder("newest");
    fetchItems("");
  };

  // Send contact request
  const handleContactRequest = async (itemId: string) => {
    try {
      const response = await fetch("/api/contactRequest/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ itemId }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send request");
      }

      setItems((prevItems) =>
        prevItems.map((item) =>
          item._id === itemId
            ? { ...item, resolveStatus: "CONTACTREQUESTED" }
            : item,
        ),
      );

      alert("Contact request sent successfully");
    } catch (error: any) {
      alert(error.message);
    }
  };

  // Format created date
  const formatDate = (date: string) => {
    if (!date || isNaN(new Date(date).getTime())) {
      return "Not available";
    }

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Session loading
  if (status === "loading") {
    return <p>Loading session...</p>;
  }

  // Authentication check
  if (status === "unauthenticated") {
    return <p>Please login first.</p>;
  }

  return (
    <div className="flex gap-6">

      {/* ============================== */}
      {/* SEARCH AND FILTER SIDEBAR      */}
      {/* ============================== */}

      <div className="sticky top-24 h-fit w-72 shrink-0 rounded border border-white/10 p-4">

        <h2 className="mb-4 text-lg font-bold">
          Search & Filters
        </h2>

        {/* Search input */}
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
          className="mb-3 w-full rounded border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Search and Clear buttons */}
        <div className="mb-6 flex gap-2">

          <button
            onClick={handleSearch}
            className="w-full cursor-pointer rounded bg-blue-600 px-3 py-2 text-white transition-all duration-200 hover:bg-blue-700 hover:shadow-lg active:scale-95"
          >
            Search
          </button>

          <button
            onClick={handleClear}
            className="w-full cursor-pointer rounded bg-gray-500 px-3 py-2 text-white transition-all duration-200 hover:bg-gray-600 hover:shadow-lg active:scale-95"
          >
            Clear
          </button>

        </div>

        {/* ============================== */}
        {/* SORT BY CREATED DATE           */}
        {/* ============================== */}

        <div className="mb-6">

          <label
            htmlFor="sortOrder"
            className="mb-2 block font-semibold"
          >
            Sort by Created Date
          </label>

          <select
            id="sortOrder"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="w-full cursor-pointer rounded border border-slate-300 bg-white px-3 py-2 text-slate-900 transition-all duration-200 hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="newest">
              Newest First
            </option>

            <option value="oldest">
              Oldest First
            </option>
          </select>

        </div>

        <hr className="mb-6 border-white/10" />

        {/* ============================== */}
        {/* CITY FILTER                    */}
        {/* ============================== */}

        <div className="mb-6">

          <p className="mb-2 font-semibold">City</p>

          <div className="flex max-h-40 flex-col gap-2 overflow-y-auto">

            {uniqueCities.map((city) => (
              <label
                key={city}
                className="flex cursor-pointer items-center gap-2 rounded px-2 py-1 text-sm transition-colors hover:bg-white/10"
              >
                <input
                  type="checkbox"
                  checked={selectedCities.includes(city)}
                  onChange={() =>
                    handleCheckboxChange(
                      city,
                      selectedCities,
                      setSelectedCities,
                    )
                  }
                  className="cursor-pointer accent-blue-600"
                />

                {city}
              </label>
            ))}

          </div>
        </div>

        <hr className="mb-6 border-white/10" />

        {/* ============================== */}
        {/* CATEGORY FILTER                */}
        {/* ============================== */}

        <div>

          <p className="mb-2 font-semibold">Category</p>

          <div className="flex max-h-40 flex-col gap-2 overflow-y-auto">

            {uniqueCategories.map((category) => (
              <label
                key={category}
                className="flex cursor-pointer items-center gap-2 rounded px-2 py-1 text-sm transition-colors hover:bg-white/10"
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() =>
                    handleCheckboxChange(
                      category,
                      selectedCategories,
                      setSelectedCategories,
                    )
                  }
                  className="cursor-pointer accent-blue-600"
                />

                {category}
              </label>
            ))}

          </div>
        </div>
      </div>

      {/* ============================== */}
      {/* ITEM DISPLAY SECTION           */}
      {/* ============================== */}

      <div className="min-w-0 flex-1">

        {/* Results count */}
        <div className="mb-4 flex items-center justify-between">

          <h2 className="text-xl font-bold">
            {role === "volunteer" ? "Lost Items" : "All Items"}
          </h2>

          {!loading && !error && (
            <p className="text-sm text-slate-400">
              {filteredItems.length} items found
            </p>
          )}

        </div>

        {/* Error message */}
        {error && (
          <div className="mb-4 rounded border border-red-500/30 bg-red-500/10 p-4 text-red-400">
            {error}
          </div>
        )}

        {/* Loading message */}
        {loading && (
          <p className="py-10 text-center text-slate-400">
            Loading items...
          </p>
        )}

        {/* No results */}
        {!loading && !error && filteredItems.length === 0 && (
          <div className="rounded-lg border border-white/10 py-16 text-center">
            <p className="text-lg font-semibold">
              No items found
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Try changing your search or filters.
            </p>

            <button
              onClick={handleClear}
              className="mt-4 cursor-pointer rounded bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Item cards */}
        {!loading && !error && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">

            {filteredItems.map((it) => (
              <div
                key={it._id}
                className="rounded-lg border border-white/10 p-4 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-400/50 hover:shadow-lg"
              >

                {/* Item image */}
                <img
                  src={`/api/viewMyItem/${it._id.toString()}/image`}
                  alt={it.title}
                  className="mb-3 h-52 w-full rounded bg-gray-100 object-contain"
                />

                {/* Item title */}
                <p className="text-lg font-bold">
                  {it.title}
                </p>

                {/* Created date */}
                <p className="mb-3 text-xs text-slate-400">
                  Posted on: {formatDate(it.createdAt)}
                </p>

                {/* City and approval status */}
                <p className="mb-2 text-sm">
                  {it.city} • {it.status}
                </p>

                {/* Item type */}
                <div className="mb-2">

                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                      it.type === "lost"
                        ? "bg-red-500/15 text-red-400"
                        : "bg-emerald-500/15 text-emerald-400"
                    }`}
                  >
                    {it.type === "lost"
                      ? "Lost Item"
                      : "Found Item"}
                  </span>

                </div>

                {/* Recovery status */}
                <p className="mb-3 text-sm">
                  {it.resolveStatus}
                </p>

                {/* Admin edit button */}
                {role === "admin" && it.status === "PENDING" && (
                  <button
                    onClick={() => handleEdit(it._id)}
                    className="mr-2 cursor-pointer rounded bg-green-500 px-3 py-2 text-white transition-all duration-200 hover:bg-green-600 hover:shadow-lg active:scale-95"
                  >
                    Edit
                  </button>
                )}

                {/* Volunteer contact request button */}
                {role === "volunteer" &&
                  it.resolveStatus === "DUE" && (
                    <button
                      onClick={() => handleContactRequest(it._id)}
                      className="w-full cursor-pointer rounded bg-blue-500 px-3 py-2 text-white transition-all duration-200 hover:bg-blue-600 hover:shadow-lg active:scale-95"
                    >
                      Send Contact Request
                    </button>
                  )}

              </div>
            ))}

          </div>
        )}
      </div>
    </div>
  );
}


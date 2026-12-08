
"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

import {
  PackageSearch,
  PackageCheck,
  Search,
  SlidersHorizontal,
  MapPin,
  Tag,
  CalendarDays,
  Clock,
  CircleCheck,
  MessagesSquare,
  ArrowRight,
  MousePointerClick,
  Layers,
  Pencil,
  X,
} from "lucide-react";

export default function AdminView() {

  const { data: session, status } = useSession();
  const router = useRouter();

  const role = (session?.user as any)?.role;

  const [items, setItems] = useState<any[]>([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const [sortOrder, setSortOrder] = useState("newest");

  // Selected item type and recovery status
  const [selectedType, setSelectedType] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("ALL");

  // Contact request loading state
  const [requesting, setRequesting] = useState("");

  // Separate lost and found items
  const lostItems = items.filter(
    (item) => item.type === "lost"
  );

  const foundItems = items.filter(
    (item) => item.type === "found"
  );

  // Items belonging to the selected type
  const typeItems = items.filter(
    (item) => item.type === selectedType
  );

  // Recovery status counts
  const dueItems = typeItems.filter(
    (item) => item.resolveStatus === "DUE"
  );

  const contactRequestedItems = typeItems.filter(
    (item) => item.resolveStatus === "CONTACTREQUESTED"
  );

  const resolvedItems = typeItems.filter(
    (item) => item.resolveStatus === "RESOLVED"
  );

  // Available cities and categories
  const uniqueCities = [
    ...new Set(typeItems.map((item) => item.city).filter(Boolean)),
  ];

  const uniqueCategories = [
    ...new Set(typeItems.map((item) => item.category).filter(Boolean)),
  ];

  // Common styling
  const inputClass =
    "w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-3 text-sm text-white outline-none transition-all duration-200 placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20";

  const buttonClass =
    "flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-3 text-sm font-bold text-slate-950 transition-all duration-200 hover:bg-emerald-300 hover:shadow-lg hover:shadow-emerald-400/20 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50";

  const cardClass =
    "flex w-full cursor-pointer flex-col items-center rounded-2xl border p-8 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-lg active:scale-[0.98]";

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
        body: JSON.stringify({
          search: searchText,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to retrieve items.");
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

  // Select lost or found items
  const handleTypeSelect = (type: string) => {

    setSelectedType(type);
    setSelectedStatus("ALL");
    setSelectedCities([]);
    setSelectedCategories([]);

  };

  // Handle filter checkboxes
  const handleCheckboxChange = (
    value: string,
    selected: string[],
    setSelected: React.Dispatch<React.SetStateAction<string[]>>
  ) => {

    if (selected.includes(value)) {

      setSelected(
        selected.filter((v) => v !== value)
      );

    } else {

      setSelected([...selected, value]);

    }
  };

  // Filter and sort items
  const filteredItems = typeItems

    .filter((item) => {

      const statusMatch =
        selectedStatus === "ALL" ||
        item.resolveStatus === selectedStatus;

      const cityMatch =
        selectedCities.length === 0 ||
        selectedCities.includes(item.city);

      const categoryMatch =
        selectedCategories.length === 0 ||
        selectedCategories.includes(item.category);

      return statusMatch && cityMatch && categoryMatch;

    })

    .sort((a, b) => {

      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();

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

  // Clear search and filters
  const handleClear = () => {

    setSearch("");
    setSelectedCities([]);
    setSelectedCategories([]);
    setSelectedStatus("ALL");
    setSortOrder("newest");

    fetchItems("");

  };

  // Edit item
  const handleEdit = (id: string) => {

    router.push(`/editItem/${id}`);

  };

  // Send contact request
  const handleContactRequest = async (itemId: string) => {

    setError("");
    setSuccess("");
    setRequesting(itemId);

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
        throw new Error(
          data.message || "Failed to send request."
        );
      }

      setItems((prevItems) =>
        prevItems.map((item) =>
          item._id === itemId
            ? {
                ...item,
                resolveStatus: "CONTACTREQUESTED",
              }
            : item
        )
      );

      setSuccess("Contact request sent successfully.");

    } catch (error: any) {

      setError(error.message);

    } finally {

      setRequesting("");

    }
  };

  // Format date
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

  // Recovery status colours
  const getStatusClass = (status: string) => {

    if (status === "RESOLVED") {
      return "border-emerald-400/20 bg-emerald-400/10 text-emerald-400";
    }

    if (status === "CONTACTREQUESTED") {
      return "border-blue-400/20 bg-blue-400/10 text-blue-400";
    }

    if (status === "DUE") {
      return "border-yellow-400/20 bg-yellow-400/10 text-yellow-400";
    }

    return "border-white/10 bg-white/5 text-slate-400";

  };

  // Recovery status cards
  const statusCards = [
    {
      value: "ALL",
      label: "All Items",
      count: typeItems.length,
      icon: Layers,
      color: "text-white",
      activeClass: "border-slate-400 bg-white/10",
    },
    {
      value: "DUE",
      label: "Due",
      count: dueItems.length,
      icon: Clock,
      color: "text-yellow-400",
      activeClass: "border-yellow-400 bg-yellow-400/10",
    },
    {
      value: "CONTACTREQUESTED",
      label: "Contact Requested",
      count: contactRequestedItems.length,
      icon: MessagesSquare,
      color: "text-blue-400",
      activeClass: "border-blue-400 bg-blue-400/10",
    },
    {
      value: "RESOLVED",
      label: "Resolved",
      count: resolvedItems.length,
      icon: CircleCheck,
      color: "text-emerald-400",
      activeClass: "border-emerald-400 bg-emerald-400/10",
    },
  ];

  // Session loading
  if (status === "loading") {
    return (
      <p className="p-10 text-center text-emerald-400">
        Loading session...
      </p>
    );
  }

  // Authentication check
  if (status === "unauthenticated") {
    return (
      <p className="p-10 text-center text-slate-400">
        Please login first.
      </p>
    );
  }

  return (

    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 px-6 py-12 text-white">

      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-10 text-center">

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10">

            <PackageSearch className="h-8 w-8 text-emerald-400" />

          </div>

          <h1 className="text-3xl font-black md:text-4xl">

            Browse{" "}

            <span className="text-emerald-400">
              Items
            </span>

          </h1>

          <p className="mt-3 text-slate-400">
            Explore and manage reported lost and found items.
          </p>

        </div>

        {/* Error Message */}
        {error && (

          <div className="mb-6 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-300">

            {error}

          </div>

        )}

        {/* Success Message */}
        {success && (

          <div className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-300">

            <CircleCheck className="h-5 w-5" />

            {success}

          </div>

        )}

        {/* Loading Message */}
        {loading && (

          <p className="mb-6 text-center text-emerald-400">
            Loading items...
          </p>

        )}

        {/* ========================== */}
        {/* LOST AND FOUND ITEM CARDS */}
        {/* ========================== */}

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">

          {/* Lost Items */}
          <button
            onClick={() => handleTypeSelect("lost")}
            aria-pressed={selectedType === "lost"}
            className={`${cardClass} ${
              selectedType === "lost"
                ? "border-yellow-400 bg-yellow-400/10"
                : "border-white/10 bg-white/5 hover:border-yellow-400/50"
            }`}
          >

            <div className="mb-4 rounded-2xl bg-yellow-400/10 p-4">

              <PackageSearch className="h-9 w-9 text-yellow-400" />

            </div>

            <h2 className="text-5xl font-black text-yellow-400">

              {lostItems.length}

            </h2>

            <h3 className="mt-3 text-xl font-bold">
              Lost Items
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              View reported lost items
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm font-bold text-yellow-400">

              View Items

              <ArrowRight className="h-4 w-4" />

            </div>

          </button>

          {/* Found Items */}
          <button
            onClick={() => handleTypeSelect("found")}
            aria-pressed={selectedType === "found"}
            className={`${cardClass} ${
              selectedType === "found"
                ? "border-emerald-400 bg-emerald-400/10"
                : "border-white/10 bg-white/5 hover:border-emerald-400/50"
            }`}
          >

            <div className="mb-4 rounded-2xl bg-emerald-400/10 p-4">

              <PackageCheck className="h-9 w-9 text-emerald-400" />

            </div>

            <h2 className="text-5xl font-black text-emerald-400">

              {foundItems.length}

            </h2>

            <h3 className="mt-3 text-xl font-bold">
              Found Items
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              View reported found items
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm font-bold text-emerald-400">

              View Items

              <ArrowRight className="h-4 w-4" />

            </div>

          </button>

        </div>

        {/* Before Selecting Item Type */}
        {selectedType === "" && (

          <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-8 text-center">

            <MousePointerClick className="mx-auto mb-3 h-8 w-8 text-slate-500" />

            <p className="text-slate-400">
              Select Lost Items or Found Items to view details.
            </p>

          </div>

        )}

        {/* ========================== */}
        {/* SELECTED ITEM TYPE SECTION */}
        {/* ========================== */}

        {selectedType !== "" && (

          <div className="mt-12">

            {/* Section Heading */}
            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">

              <h2
                className={`text-2xl font-black ${
                  selectedType === "lost"
                    ? "text-yellow-400"
                    : "text-emerald-400"
                }`}
              >

                {selectedType === "lost"
                  ? "Lost Items"
                  : "Found Items"}

              </h2>

              <button
                onClick={() => setSelectedType("")}
                className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-slate-900 px-4 py-2 text-sm text-slate-400 transition hover:border-emerald-400 hover:text-white"
              >

                <X className="h-4 w-4" />

                Close

              </button>

            </div>

            {/* ========================== */}
            {/* RECOVERY STATUS CARDS      */}
            {/* ========================== */}

            <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">

              {statusCards.map((card) => (

                <button
                  key={card.value}
                  onClick={() => setSelectedStatus(card.value)}
                  aria-pressed={selectedStatus === card.value}
                  className={`cursor-pointer rounded-2xl border p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                    selectedStatus === card.value
                      ? card.activeClass
                      : "border-white/10 bg-white/5 hover:border-emerald-400/40"
                  }`}
                >

                  <div className="mb-3 flex items-center justify-between">

                    <card.icon
                      className={`h-6 w-6 ${card.color}`}
                    />

                    <span className={`text-3xl font-black ${card.color}`}>

                      {card.count}

                    </span>

                  </div>

                  <p className={`text-sm font-bold ${card.color}`}>

                    {card.label}

                  </p>

                </button>

              ))}

            </div>

            {/* ========================== */}
            {/* FILTERS AND ITEM DISPLAY   */}
            {/* ========================== */}

            <div className="flex flex-col gap-6 lg:flex-row">

              {/* Search and Filter Sidebar */}
              <aside className="h-fit w-full shrink-0 rounded-2xl border border-white/10 bg-white/5 p-5 lg:sticky lg:top-24 lg:w-64">

                <h2 className="mb-5 flex items-center gap-2 text-lg font-bold">

                  <SlidersHorizontal className="h-5 w-5 text-emerald-400" />

                  Search & Filters

                </h2>

                {/* Search Input */}
                <input
                  type="text"
                  placeholder="Search items..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSearch();
                    }
                  }}
                  className={inputClass}
                />

                {/* Search and Clear */}
                <div className="mb-6 mt-3 flex gap-2">

                  <button
                    onClick={handleSearch}
                    className={`${buttonClass} flex-1`}
                  >

                    <Search className="h-4 w-4" />

                    Search

                  </button>

                  <button
                    onClick={handleClear}
                    className="flex-1 cursor-pointer rounded-xl border border-white/10 bg-slate-800 px-3 py-2 text-sm font-bold text-slate-300 transition-all duration-200 hover:bg-slate-700 hover:text-white active:scale-95"
                  >

                    Clear

                  </button>

                </div>

                {/* Sorting */}
                <div className="mb-6">

                  <label className="mb-2 block text-sm font-bold text-slate-300">

                    Sort by Created Date

                  </label>

                  <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    className={inputClass}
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

                {/* City Filter */}
                <div className="mb-6">

                  <p className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-300">

                    <MapPin className="h-4 w-4 text-emerald-400" />

                    City

                  </p>

                  <div className="flex max-h-40 flex-col gap-2 overflow-y-auto">

                    {uniqueCities.map((city) => (

                      <label
                        key={city}
                        className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-sm text-slate-300 transition hover:bg-emerald-400/10 hover:text-emerald-400"
                      >

                        <input
                          type="checkbox"
                          checked={selectedCities.includes(city)}
                          onChange={() =>
                            handleCheckboxChange(
                              city,
                              selectedCities,
                              setSelectedCities
                            )
                          }
                          className="h-4 w-4 cursor-pointer accent-emerald-400"
                        />

                        {city}

                      </label>

                    ))}

                  </div>

                </div>

                <hr className="mb-6 border-white/10" />

                {/* Category Filter */}
                <div>

                  <p className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-300">

                    <Tag className="h-4 w-4 text-emerald-400" />

                    Category

                  </p>

                  <div className="flex max-h-40 flex-col gap-2 overflow-y-auto">

                    {uniqueCategories.map((category) => (

                      <label
                        key={category}
                        className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-sm text-slate-300 transition hover:bg-emerald-400/10 hover:text-emerald-400"
                      >

                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(category)}
                          onChange={() =>
                            handleCheckboxChange(
                              category,
                              selectedCategories,
                              setSelectedCategories
                            )
                          }
                          className="h-4 w-4 cursor-pointer accent-emerald-400"
                        />

                        {category}

                      </label>

                    ))}

                  </div>

                </div>

              </aside>

              {/* ========================== */}
              {/* ITEM CARDS                 */}
              {/* ========================== */}

              <div className="min-w-0 flex-1">

                {/* Results Heading */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                  <h2 className="text-xl font-bold">

                    {
                      statusCards.find(
                        (card) => card.value === selectedStatus
                      )?.label
                    }

                  </h2>

                  <p className="text-sm text-slate-400">

                    {filteredItems.length} items found

                  </p>

                </div>

                {/* Empty State */}
                {!loading && !error && filteredItems.length === 0 && (

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-12 text-center">

                    <PackageSearch className="mx-auto mb-4 h-12 w-12 text-slate-500" />

                    <h3 className="text-xl font-bold">
                      No Items Found
                    </h3>

                    <p className="mt-2 text-sm text-slate-400">
                      Try changing your search or filters.
                    </p>

                    <button
                      onClick={handleClear}
                      className={`${buttonClass} mx-auto mt-5`}
                    >

                      Clear Filters

                    </button>

                  </div>

                )}

                {/* Item List */}
                {!loading && (

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                    {filteredItems.map((it) => (

                      <div
                        key={it._id}
                        className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-4 shadow-lg transition-all duration-200 hover:-translate-y-1 hover:border-emerald-400/40 hover:shadow-emerald-400/5"
                      >

                        {/* Item Image */}
                        <img
                          src={`/api/viewMyItem/${it._id.toString()}/image`}
                          alt={it.title}
                          className="mb-4 h-52 w-full rounded-xl border border-white/10 bg-slate-900 object-contain"
                        />

                        {/* Item Title */}
                        <h3 className="mb-3 break-words text-lg font-black text-white">

                          {it.title}

                        </h3>

                        {/* Item Type and Recovery Status */}
                        <div className="mb-4 flex flex-wrap gap-2">

                          <span
                            className={`rounded-full border px-3 py-1 text-xs font-bold ${
                              it.type === "lost"
                                ? "border-yellow-400/20 bg-yellow-400/10 text-yellow-400"
                                : "border-emerald-400/20 bg-emerald-400/10 text-emerald-400"
                            }`}
                          >

                            {it.type === "lost"
                              ? "Lost Item"
                              : "Found Item"}

                          </span>

                          <span
                            className={`rounded-full border px-3 py-1 text-xs font-bold ${getStatusClass(
                              it.resolveStatus
                            )}`}
                          >

                            {it.resolveStatus === "CONTACTREQUESTED"
                              ? "CONTACT REQUESTED"
                              : it.resolveStatus}

                          </span>

                        </div>

                        {/* Item Details */}
                        <div className="mb-4 space-y-3 text-sm text-slate-300">

                          <p className="flex items-center gap-2">

                            <MapPin className="h-4 w-4 shrink-0 text-emerald-400" />

                            {it.city}

                          </p>

                          <p className="flex items-center gap-2">

                            <Tag className="h-4 w-4 shrink-0 text-emerald-400" />

                            {it.category}

                          </p>

                          <p className="flex items-center gap-2">

                            <CalendarDays className="h-4 w-4 shrink-0 text-emerald-400" />

                            Posted on: {formatDate(it.createdAt)}

                          </p>

                          {/* Description */}
                          <p className="break-words leading-relaxed text-slate-400">

                            {it.description}

                          </p>

                        </div>

                        {/* Approval Status */}
                        <div className="mb-4 rounded-lg border border-white/10 bg-slate-900/70 p-3 text-xs">

                          <span className="text-slate-400">
                            Approval Status:{" "}
                          </span>

                          <span
                            className={`font-bold ${
                              it.status === "APPROVED"
                                ? "text-emerald-400"
                                : it.status === "PENDING"
                                  ? "text-yellow-400"
                                  : "text-slate-300"
                            }`}
                          >

                            {it.status}

                          </span>

                        </div>

                        {/* Action Buttons */}
                        <div className="mt-auto">

                          {/* Admin Edit Button */}
                          {role === "admin" &&
                            it.status === "PENDING" && (

                              <button
                                onClick={() => handleEdit(it._id)}
                                className={`${buttonClass} w-full`}
                              >

                                <Pencil className="h-4 w-4" />

                                Edit Item

                              </button>

                            )}

                          {/* Volunteer Contact Request */}
                          {role === "volunteer" &&
                            it.type === "lost" &&
                            it.status === "APPROVED" &&
                            it.resolveStatus === "DUE" && (

                              <button
                                onClick={() =>
                                  handleContactRequest(it._id)
                                }
                                disabled={requesting !== ""}
                                className={`${buttonClass} w-full`}
                              >

                                <MessagesSquare className="h-4 w-4" />

                                {requesting === it._id
                                  ? "Sending..."
                                  : "Send Contact Request"}

                              </button>

                            )}

                        </div>

                      </div>

                    ))}

                  </div>

                )}

              </div>

            </div>

          </div>

        )}

      </div>

    </section>
  );
}

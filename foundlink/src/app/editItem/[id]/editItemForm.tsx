"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function EditItemForm({ item }: { item: any }) {

  console.log("FETCH URL =", `/api/editMyItem/${item._id}`);
  const router = useRouter();

  const [title, setTitle] = useState(item.title || "");
  const [city, setCity] = useState(item.city || "");
  const [description, setDescription] = useState(item.description || "");
  const [type, setType] = useState(item.type || "");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [msg, setMsg] = useState("");
  console.log(type);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");

    const fd = new FormData();
    fd.append("title", title);
    fd.append("city", city);
    fd.append("description", description);
    fd.append("type", type);
    if (imageFile) fd.append("image", imageFile);

    const res = await fetch(`/api/editMyItem/${item._id}`, {
      method: "PATCH",
      body: fd,
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      setMsg(err.error || "Update failed");
      return;
    }

    setMsg("Updated!");
    // router.push("/viewItem"); // or router.back()
  };

  return (
    <form 
    onSubmit={onSubmit}
    className="mx-auto my-12 w-full max-w-xl space-y-6 
             rounded-2xl border border-gray-700 
             bg-gray-900/40 p-8 shadow-lg"
             
             //onSubmit={onSubmit} className="max-w-lg space-y-4"//
             >
      <h1 className="text-center text-3xl font-bold">
          Edit Item
      </h1>

      <p className="text-center text-sm text-gray-400">
          Update your item details below.
      </p>
      <label htmlFor="title" className="block mb-2 font-medium">Title</label>
      <input
        id="title"
        className="border p-2 w-full"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        className="flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-sm"
      />
      <label htmlFor="city" className="block mb-2 font-medium">City</label>
      <input
        id="city"
        className="border p-2 w-full"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="City"
        className="flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-sm"
      />
      <label htmlFor="description" className="block mb-2 font-medium">Description</label>
      <textarea
        id="description"
        className="border p-2 w-full"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
        className="flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-sm"
        rows={4}      
      />
      {/* <label htmlFor="image">Image</label> */}
      <label className="block mb-2 font-medium"> Image </label>
      <input
        id="image"
        className="border p-2 w-full"
        type="file"
        accept="image/*"
        onChange={(e) => setImageFile(e.target.files?.[0] || null)}
        className="flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-sm"
      />
      
      <div>
          <label >
            Type
          </label>

          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
            <label className="flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-sm">
              <span className="capitalize text-white-900">Lost</span>

              <input
                type="radio"
                name="type"
                value="lost"
                checked={type === "lost"}
                  onChange={() => setType("lost")}
                  className="border p-2 w-full"
                  className="flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-sm"
              />
              <span className="capitalize text-white-900">Found</span>
              <input
                type="radio"
                name="type"
                value="found"
                  checked={type === "found"}     
                  onChange={() => setType("found")}
                  className="border p-2 w-full"
                  className="flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-sm"
              />
            </label>
          </div>
        </div>

      {msg && <p className="text-sm">{msg}</p>}

      <button className="bg-white text-black px-4 py-2 rounded" className="flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-sm" font-bold >
        Save Changes here
      </button>
    </form>
  );
}
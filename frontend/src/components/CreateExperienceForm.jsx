import React, { useState } from "react";
import {
  MapPinIcon,
  ClockIcon,
  UserGroupIcon,
  TagIcon,
  PlusCircleIcon,
  CurrencyPoundIcon,
  UserIcon,
} from "@heroicons/react/24/solid";

const CreateExperienceForm = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    hours: "",
    minutes: "",
    selectedDate: "",
    availableDates: [],
    groupPricePerPerson: 0,
    privatePrice: 0,
    groupMinAttendees: 0,
    groupMaxAttendees: 0,
    sessionTypes: [],
    categoryId: 0,
  });
  const [categories, setCategories] = useState([
    { id: 1, name: "Food & Drink" },
    { id: 2, name: "Music" },
    { id: 3, name: "Arts" },
    { id: 4, name: "Sports" },
  ]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (type) => {
    setForm((prev) => {
      const sessionTypes = prev.sessionTypes.includes(type)
        ? prev.sessionTypes.filter((t) => t !== type)
        : [...prev.sessionTypes, type];
      return { ...prev, sessionTypes };
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-center px-4 py-10">
      <form className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-6xl space-y-8">
        <h2 className="text-3xl font-bold text-gray-900 text-center">Create New Experience</h2>

        <div className="grid md:grid-cols-2 gap-5 divide-x divide-gray-300">
          {/* Left Side */}
          <div className="space-y-6 pr-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Italian Cooking Class"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Tell us about your experience..."
                rows={3}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <div className="relative">
                <MapPinIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g. Rome, Italy"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* Date Picker */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Available Dates</label>
              <div className="flex gap-4 items-center mb-2">
                <input
                  type="date"
                  value={form.selectedDate}
                  onChange={(e) => setForm({ ...form, selectedDate: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (form.selectedDate && !form.availableDates.includes(form.selectedDate)) {
                      setForm((prev) => ({
                        ...prev,
                        availableDates: [...prev.availableDates, form.selectedDate],
                        selectedDate: "",
                      }));
                    }
                  }}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  Add
                </button>
              </div>
              <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                {form.availableDates.map((date, idx) => (
                  <li key={idx} className="flex justify-between items-center">
                    {date}
                    <button
                      type="button"
                      className="text-red-500 text-xs hover:underline"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          availableDates: prev.availableDates.filter((d) => d !== date),
                        }))
                      }
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Duration */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
              <div className="flex gap-4 items-center">
                {/* Hours */}
                <div className="relative w-1/2">
                  <ClockIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="number"
                    name="hours"
                    min={0}
                    value={form.hours}
                    onChange={handleChange}
                    placeholder="Hours"
                    className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">hr</span>
                </div>

                {/* Minutes */}
                <div className="relative w-1/2">
                  <ClockIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="number"
                    name="minutes"
                    min={0}
                    max={59}
                    value={form.minutes}
                    onChange={handleChange}
                    placeholder="Minutes"
                    className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">min</span>
                </div>
              </div>
            </div>
            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <div className="relative">
                <TagIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <select
                  name="categoryId"
                  value={form.categoryId}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* Session Types */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Experience Type</label>
              <div className="flex gap-6 mt-2">
                {["GROUP", "PRIVATE"].map((type) => (
                  <label key={type} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      className="form-checkbox text-indigo-600"
                      checked={form.sessionTypes.includes(type)}
                      onChange={() => handleCheckboxChange(type)}
                    />
                    <span>{type.charAt(0) + type.slice(1).toLowerCase()}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Private Pricing */}
            {form.sessionTypes.includes("PRIVATE") && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Private Price (£)</label>
                <div className="relative">
                  <CurrencyPoundIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    name="privatePrice"
                    value={form.privatePrice}
                    onChange={handleChange}

                    type="number"
                    placeholder="e.g. 200"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
            )}

            {/* Group Pricing */}
            {form.sessionTypes.includes("GROUP") && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Group Price/Person (£)</label>
                  <div className="relative">
                    <CurrencyPoundIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      name="groupPricePerPerson"
                      value={form.groupPricePerPerson}
                      onChange={handleChange}
                      type="number"
                      placeholder="e.g. 50"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Min Group Attendees</label>
                  <div className="relative">
                    <UserIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      name="groupMinAttendees"
                      value={form.groupMinAttendees}
                      onChange={handleChange}
                      type="number"
                      placeholder="e.g. 2"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Max Group Attendees</label>
                  <div className="relative">
                    <UserGroupIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      name="groupMaxAttendees"
                      value={form.groupMaxAttendees}
                      onChange={handleChange}
                      type="number"
                      placeholder="e.g. 10"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </>
            )}
          </div>

        </div>
        {/* Submit Button */}
        <div>
          <button
            type="submit"
            className="w-full py-4 px-6 bg-indigo-600 text-white text-lg font-semibold rounded-lg hover:bg-indigo-700 flex items-center justify-center gap-2"
          >
            <PlusCircleIcon className="w-6 h-6" />
            Submit Experience
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateExperienceForm;

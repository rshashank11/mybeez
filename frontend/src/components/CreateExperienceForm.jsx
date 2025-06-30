import { useState, useEffect } from "react";

const CreateExperienceForm = () => {
  const [form, setForm] = useState({
    title: "", // string
    description: "", // string
    location: "", // string
    durationMinutes: "", // string from input, parsed to number on submit
    groupPricePerPerson: "", // string from input, parsed to number on submit
    privatePrice: "", // string from input, parsed to number on submit
    groupMinAttendees: "", // string from input, parsed to number on submit
    groupMaxAttendees: "", // string from input, parsed to number on submit
    sessionTypes: [], // array of strings (e.g., ["GROUP", "PRIVATE"])
    categoryId: "", // string from select, parsed to number on submit
  });

  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [errorCategories, setErrorCategories] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/experience_categories"); // Adjust this API endpoint as needed
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        const data = await res.json();
        setCategories(data);
      } catch (error) {
        console.error("Error fetching categories:", error);
        setErrorCategories("Failed to load categories. Please try again.");
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // Handle number inputs to ensure they are stored as numbers if directly needed in state
    // For this form, we're keeping them as strings in state and parsing on submit,
    // which is a common and often safer pattern for form inputs.
    // However, if you explicitly wanted them as numbers in state as soon as they are typed,
    // you would do: const newValue = type === 'number' ? parseFloat(value) : value;
    // For now, sticking to string in state for number fields as in original useState setup.

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (type) => {
    setForm((prev) => ({
      ...prev,
      sessionTypes: prev.sessionTypes.includes(type)
        ? prev.sessionTypes.filter((t) => t !== type)
        : [...prev.sessionTypes, type],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Create the payload with all values parsed to their final number types for API
    const payload = {
      title: form.title,
      description: form.description,
      location: form.location,
      durationMinutes: parseInt(form.durationMinutes, 10), // Ensure base 10 for parseInt
      groupPricePerPerson: parseInt(form.groupPricePerPerson, 10),
      privatePrice: parseInt(form.privatePrice, 10),
      groupMinAttendees: parseInt(form.groupMinAttendees, 10),
      groupMaxAttendees: parseInt(form.groupMaxAttendees, 10),
      sessionTypes: form.sessionTypes, // Already an array of strings
      categoryId: parseInt(form.categoryId, 10), // Ensure base 10 for parseInt
    };

    // Basic validation
    if (payload.sessionTypes.length === 0) {
      alert("Please select at least one session type (Group or Private).");
      return;
    }

    if (payload.sessionTypes.includes("GROUP")) {
      if (
        isNaN(payload.groupPricePerPerson) || payload.groupPricePerPerson < 0 ||
        isNaN(payload.groupMinAttendees) || payload.groupMinAttendees < 0 ||
        isNaN(payload.groupMaxAttendees) || payload.groupMaxAttendees < 0
      ) {
        alert(
          "Please ensure all group session details (Price, Min/Max Attendees) are valid numbers."
        );
        return;
      }
      if (payload.groupMinAttendees > payload.groupMaxAttendees) {
        alert("Minimum group attendees cannot be greater than maximum group attendees.");
        return;
      }
    }

    if (payload.sessionTypes.includes("PRIVATE")) {
      if (isNaN(payload.privatePrice) || payload.privatePrice < 0) {
        alert("Please ensure the private session price is a valid number.");
        return;
      }
    }

    if (isNaN(payload.durationMinutes) || payload.durationMinutes <= 0) {
      alert("Please enter a valid duration in minutes.");
      return;
    }

    if (isNaN(payload.categoryId) || payload.categoryId <= 0) {
      alert("Please select a valid category.");
      return;
    }

    try {
      const res = await fetch("/api/experiences", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Include Authorization header if needed, e.g., "Authorization": `Bearer ${yourAuthToken}`
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        alert("Experience submitted successfully!");
        // Reset form to initial state with empty strings/array
        setForm({
          title: "",
          description: "",
          location: "",
          durationMinutes: "",
          groupPricePerPerson: "",
          privatePrice: "",
          groupMinAttendees: "",
          groupMaxAttendees: "",
          sessionTypes: [],
          categoryId: "",
        });
      } else {
        const errorData = await res.json();
        alert(
          `Error submitting experience: ${errorData.message || res.statusText}`
        );
      }
    } catch (err) {
      console.error("Network or submission error:", err);
      alert("Network error. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <form
        className="bg-white p-8 rounded-xl shadow-md w-full max-w-2xl space-y-6"
        onSubmit={handleSubmit}
      >
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-6">
          Create New Experience
        </h2>

        {/* Basic Information */}
        <div className="space-y-4">
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Experience Title
            </label>
            <input
              type="text"
              name="title"
              id="title"
              placeholder="e.g., Guided City Tour, Cooking Class"
              value={form.title} // string
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 transition duration-150 ease-in-out"
              required
            />
          </div>
          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Description
            </label>
            <textarea
              name="description"
              id="description"
              placeholder="Provide a detailed description of the experience, what participants will do, and what they will learn."
              value={form.description} // string
              onChange={handleChange}
              rows="4"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 transition duration-150 ease-in-out resize-y"
              required
            />
          </div>
          <div>
            <label
              htmlFor="location"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Location
            </label>
            <input
              type="text"
              name="location"
              id="location"
              placeholder="e.g., Central Park, New York"
              value={form.location} // string
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 transition duration-150 ease-in-out"
              required
            />
          </div>
          <div>
            <label
              htmlFor="durationMinutes"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Duration (minutes)
            </label>
            <input
              type="number"
              name="durationMinutes"
              id="durationMinutes"
              placeholder="e.g., 90"
              value={form.durationMinutes} // string in state, parsed on submit
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 transition duration-150 ease-in-out"
              min="1"
              required
            />
          </div>
        </div>

        {/* Session Types */}
        <div className="border-t border-gray-200 pt-6 space-y-4">
          <label className="block text-lg font-semibold text-gray-800">
            Available Session Types
            <p className="text-sm font-normal text-gray-500 mt-1">
              Select if this experience can be booked as a group session,
              private session, or both.
            </p>
          </label>
          <div className="flex flex-wrap gap-6">
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={form.sessionTypes.includes("GROUP")}
                onChange={() => handleCheckboxChange("GROUP")}
                className="form-checkbox h-5 w-5 text-indigo-600 rounded focus:ring-indigo-600"
              />
              <span className="ml-2 text-gray-700">Group Session</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={form.sessionTypes.includes("PRIVATE")}
                onChange={() => handleCheckboxChange("PRIVATE")}
                className="form-checkbox h-5 w-5 text-indigo-600 rounded focus:ring-indigo-600"
              />
              <span className="ml-2 text-gray-700">Private Session</span>
            </label>
          </div>
        </div>

        {/* Pricing and Attendees */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-gray-200 pt-6">
          <div>
            <label
              htmlFor="groupPricePerPerson"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Group Price Per Person (£)
            </label>
            <input
              type="number"
              name="groupPricePerPerson"
              id="groupPricePerPerson"
              placeholder="e.g., 25"
              value={form.groupPricePerPerson} // string in state, parsed on submit
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 transition duration-150 ease-in-out"
              min="0"
            />
          </div>
          <div>
            <label
              htmlFor="privatePrice"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Private Session Price (£)
            </label>
            <input
              type="number"
              name="privatePrice"
              id="privatePrice"
              placeholder="e.g., 150"
              value={form.privatePrice} // string in state, parsed on submit
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 transition duration-150 ease-in-out"
              min="0"
            />
          </div>
          <div>
            <label
              htmlFor="groupMinAttendees"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Minimum Group Attendees
            </label>
            <input
              type="number"
              name="groupMinAttendees"
              id="groupMinAttendees"
              placeholder="e.g., 2"
              value={form.groupMinAttendees} // string in state, parsed on submit
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 transition duration-150 ease-in-out"
              min="0"
            />
          </div>
          <div>
            <label
              htmlFor="groupMaxAttendees"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Maximum Group Attendees
            </label>
            <input
              type="number"
              name="groupMaxAttendees"
              id="groupMaxAttendees"
              placeholder="e.g., 10"
              value={form.groupMaxAttendees} // string in state, parsed on submit
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 transition duration-150 ease-in-out"
              min="0"
            />
          </div>
        </div>

        {/* Category Dropdown */}
        <div className="border-t border-gray-200 pt-6">
          <div>
            <label
              htmlFor="categoryId"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Category
            </label>
            {loadingCategories ? (
              <p className="text-gray-600">Loading categories...</p>
            ) : errorCategories ? (
              <p className="text-red-600">{errorCategories}</p>
            ) : (
              <select
                name="categoryId"
                id="categoryId"
                value={form.categoryId} // string in state, parsed on submit
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-600 focus:border-indigo-600 transition duration-150 ease-in-out bg-white"
                required
              >
                <option value="" disabled>
                  Select a category
                </option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 transition duration-150 ease-in-out"
        >
          Submit Experience
        </button>
      </form>
    </div>
  );
};

export default CreateExperienceForm;
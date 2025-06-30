import { useState } from "react";

const CreateExperienceForm = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    durationMinutes: "",
    groupPricePerPerson: "",
    privatePrice: "",
    groupMinAttendees: "",
    groupMaxAttendees: "",
    sessionTypes: [],
    categoryId: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (type) => {
    setForm((prev) => ({
      ...prev,
      sessionTypes: prev.sessionTypes.includes(type)
        ? prev.sessionTypes.filter((t) => t !== type)
        : [...prev.sessionTypes, type]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      durationMinutes: parseInt(form.durationMinutes),
      groupPricePerPerson: parseInt(form.groupPricePerPerson),
      privatePrice: parseInt(form.privatePrice),
      groupMinAttendees: parseInt(form.groupMinAttendees),
      groupMaxAttendees: parseInt(form.groupMaxAttendees)
    };

    try {
      const res = await fetch("/api/experiences", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
          // Include Authorization header if needed
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        alert("Experience submitted!");
      } else {
        alert("Error submitting experience.");
      }
    } catch (err) {
      console.error(err);
      alert("Network error.");
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <input type="text" name="title" placeholder="Title" value={form.title} onChange={handleChange} className="w-full p-3 border rounded-lg" />
      <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} className="w-full p-3 border rounded-lg" />
      <input type="text" name="location" placeholder="Location" value={form.location} onChange={handleChange} className="w-full p-3 border rounded-lg" />
      <input type="number" name="durationMinutes" placeholder="Duration (minutes)" value={form.durationMinutes} onChange={handleChange} className="w-full p-3 border rounded-lg" />

      <div className="flex space-x-4">
        <label>
          <input type="checkbox" checked={form.sessionTypes.includes("GROUP")} onChange={() => handleCheckboxChange("GROUP")} />
          <span className="ml-2">Group</span>
        </label>
        <label>
          <input type="checkbox" checked={form.sessionTypes.includes("PRIVATE")} onChange={() => handleCheckboxChange("PRIVATE")} />
          <span className="ml-2">Private</span>
        </label>
      </div>

      <input type="number" name="groupPricePerPerson" placeholder="Group Price/Person" value={form.groupPricePerPerson} onChange={handleChange} className="w-full p-3 border rounded-lg" />
      <input type="number" name="privatePrice" placeholder="Private Price" value={form.privatePrice} onChange={handleChange} className="w-full p-3 border rounded-lg" />
      <input type="number" name="groupMinAttendees" placeholder="Min Group Attendees" value={form.groupMinAttendees} onChange={handleChange} className="w-full p-3 border rounded-lg" />
      <input type="number" name="groupMaxAttendees" placeholder="Max Group Attendees" value={form.groupMaxAttendees} onChange={handleChange} className="w-full p-3 border rounded-lg" />

      <input type="number" name="categoryId" placeholder="Category ID" value={form.categoryId} onChange={handleChange} className="w-full p-3 border rounded-lg" />

      <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-lg">Submit Experience</button>
    </form>
  );
};

export default CreateExperienceForm;

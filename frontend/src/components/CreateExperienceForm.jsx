import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";
import "react-day-picker/dist/style.css"; // Import the default styling
import {
  MapPinIcon,
  UserGroupIcon,
  TagIcon,
  PlusCircleIcon,
  CurrencyPoundIcon,
  UserIcon,
  CalendarIcon,
  UserPlusIcon,
  TrashIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationCircleIcon
} from "@heroicons/react/24/solid";
import ImageUpload from "../components/ImageUpload";

// Helper function to format 24-hour time to 12-hour AM/PM format
const formatTimeForDisplay = (time24) => {
  if (!time24) return "";
  const [hours, minutes] = time24.split(":");
  const h = parseInt(hours, 10);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = ((h + 11) % 12 + 1);
  return `${hour12}:${minutes} ${suffix}`;
};

const CreateExperienceForm = () => {
  const navigate = useNavigate();
  const pickerRef = useRef(null);

  // --- FORM STATE ---
  const [notification, setNotification] = useState({ message: "", type: "" });
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    availableSlots: [],
    groupPricePerPerson: "",
    privatePrice: "",
    groupMinAttendees: "",
    sessionTypes: [],
    categoryId: "",
  });

  // --- SLOT CREATION STATE ---
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  // UPDATED: Now stores objects with date and capacity
  const [selectedSlots, setSelectedSlots] = useState([]);
  const [newSlotTimes, setNewSlotTimes] = useState({ startTime: "09:00", endTime: "12:00" });

  const [selectedFiles, setSelectedFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [slotError, setSlotError] = useState("");
  const [categories, setCategories] = useState([]);
  const [errors, setErrors] = useState({});

  // --- DATA FETCHING & UI EFFECTS ---
  useEffect(() => {
    axios
      .get("http://localhost:8080/experiences/categories")
      .then((res) => { setCategories(res.data); })
      .catch((err) => console.error("Error fetching categories:", err));
  }, []);

  useEffect(() => {
    if (notification.message) {
      const timer = setTimeout(() => {
        if (notification.type === 'success') navigate('/host/dashboard');
        setNotification({ message: "", type: "" });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [notification, navigate]);
  
  useEffect(() => {
    function handleClickOutside(event) {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
        setIsPickerOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [pickerRef]);

  // --- HANDLERS ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleCheckboxChange = (type) => {
    setForm((prev) => {
      const sessionTypes = prev.sessionTypes.includes(type)
        ? prev.sessionTypes.filter((t) => t !== type)
        : [...prev.sessionTypes, type];
      return { ...prev, sessionTypes };
    });
    if (errors.sessionTypes) setErrors((prev) => ({ ...prev, sessionTypes: "" }));
  };

  const handleFileChange = (files) => {
    setSelectedFiles(prev => [...prev, ...Array.from(files)]);
    if (errors.images) setErrors(prev => ({ ...prev, images: "" }));
  };

  const handleFileRemove = (indexToRemove) => {
    setSelectedFiles(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  const handleNewSlotTimeChange = (field, value) => {
    setSlotError("");
    setNewSlotTimes(prev => ({ ...prev, [field]: value }));
  };
  
  // NEW: Updates the capacity for a specific date in the temporary `selectedSlots` state
  const handleCapacityChange = (dateToUpdate, capacity) => {
    const newCapacity = parseInt(capacity, 10);
    setSelectedSlots(prevSlots => 
      prevSlots.map(slot => 
        slot.date.getTime() === dateToUpdate.getTime() 
          ? { ...slot, capacity: isNaN(newCapacity) ? '' : newCapacity } 
          : slot
      )
    );
  };
  
  // NEW: Handles the selection/deselection of dates from the calendar
  const handleDateSelect = (dates) => {
    if (!dates) {
      dates = [];
    }
    // Default capacity when a new date is selected
    const defaultCapacity = 10;
    const newSelectedSlots = dates.map(date => {
      const existingSlot = selectedSlots.find(s => s.date.getTime() === date.getTime());
      return existingSlot || { date, capacity: defaultCapacity };
    });
    setSelectedSlots(newSelectedSlots);
  };

  // UPDATED: Adds the configured slots to the main form state
  const handleAddSlots = () => {
    if (selectedSlots.length === 0) {
      setSlotError("Please select at least one date.");
      return;
    }
    if (newSlotTimes.endTime <= newSlotTimes.startTime) {
      setSlotError("End time must be after start time.");
      return;
    }

    const invalidCapacity = selectedSlots.some(slot => !slot.capacity || slot.capacity < 1);
    if (invalidCapacity) {
      setSlotError("Capacity for each date must be at least 1.");
      return;
    }

    const slotsToAdd = selectedSlots.map(slot => ({
      ...newSlotTimes,
      capacity: slot.capacity,
      date: format(slot.date, 'yyyy-MM-dd'),
      id: Date.now() + slot.date.getTime()
    }));

    setForm(prev => ({
      ...prev,
      availableSlots: [...prev.availableSlots, ...slotsToAdd]
    }));
    
    if(errors.availableSlots) setErrors(prev => ({...prev, availableSlots: ""}));
    
    // Reset inputs after adding
    setSelectedSlots([]);
    setSlotError("");
    setIsPickerOpen(false);
  };

  const handleDeleteSlot = (idToDelete) => {
    setForm(prev => ({
      ...prev,
      availableSlots: prev.availableSlots.filter(slot => slot.id !== idToDelete)
    }));
  };

  const renderError = (field) =>
    errors[field] && (
      <p className="text-yellow-600 text-sm mt-1">{errors[field]}</p>
    );

  // --- Functions (validateForm, uploadImages, handleSubmit) remain the same ---
  // ... (Your existing validateForm, uploadImages, and handleSubmit functions)
    const validateForm = () => {
    const newErrors = {};

    if (!form.title.trim()) newErrors.title = "Title is required.";
    if (!form.description.trim()) newErrors.description = "Description is required.";
    if (!form.location.trim()) newErrors.location = "Location is required.";
    if (selectedFiles.length === 0) newErrors.images = "Please upload at least one image.";
    if (form.availableSlots.length === 0) newErrors.availableSlots = "Add at least one time slot.";
    if (!form.categoryId) newErrors.categoryId = "Select a category.";
    if (form.sessionTypes.length === 0) newErrors.sessionTypes = "Select at least one session type.";

    if (form.sessionTypes.includes("PRIVATE")) {
      if (!form.privatePrice || parseFloat(form.privatePrice) <= 0) {
        newErrors.privatePrice = "Enter a valid private session price.";
      }
    }

    if (form.sessionTypes.includes("GROUP")) {
      if (!form.groupPricePerPerson || parseFloat(form.groupPricePerPerson) <= 0) {
        newErrors.groupPricePerPerson = "Enter a valid group price.";
      }
      
      const minAttendees = parseInt(form.groupMinAttendees, 10);

      if (!form.groupMinAttendees || minAttendees < 2) {
        newErrors.groupMinAttendees = "Minimum attendees must be at least 2.";
      } else if (form.availableSlots.length > 0) {
        const minSlotCapacity = Math.min(...form.availableSlots.map(slot => parseInt(slot.capacity, 10)));
        
        if (minAttendees > minSlotCapacity) {
          newErrors.groupMinAttendees = `Minimum attendees (${minAttendees}) cannot exceed the smallest slot capacity (${minSlotCapacity}).`;
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const uploadImages = async (files) => {
    const uploadedUrls = [];
    const CLOUD_NAME = "dxzxsw8qn";
    const UPLOAD_PRESET = "mybeez-image-uploads";

    for (const file of files) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", UPLOAD_PRESET);
      try {
        const res = await axios.post(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, formData);
        uploadedUrls.push(res.data.secure_url);
      } catch (err) {
        console.error("Image upload failed:", err);
      }
    }
    return uploadedUrls;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsUploading(true);
    const imageUrls = await uploadImages(selectedFiles);

    if (imageUrls.length !== selectedFiles.length) {
      setNotification({ message: "Some images failed to upload.", type: 'error' });
      setIsUploading(false);
      return;
    }

    const payload = {
      ...form,
      imageUrls,
      groupPricePerPerson: form.sessionTypes.includes("GROUP") ? parseFloat(form.groupPricePerPerson) : null,
      privatePrice: form.sessionTypes.includes("PRIVATE") ? parseFloat(form.privatePrice) : null,
      groupMinAttendees: form.sessionTypes.includes("GROUP") ? parseInt(form.groupMinAttendees) : null,
      categoryId: parseInt(form.categoryId),
      availableSlots: form.availableSlots.map(({id, ...slot}) => ({...slot, capacity: parseInt(slot.capacity)})),
    };

    try {
      await axios.post("http://localhost:8080/experiences", payload);
      setNotification({ message: "Experience submitted successfully!", type: 'success' });
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Failed to submit experience.";
      setNotification({ message: errorMessage, type: 'error' });
      console.error(err);
    } finally {
      setIsUploading(false);
    }
  };

  // Display text for the date picker input
  const datePickerDisplayValue = selectedSlots.length > 0 
    ? `${selectedSlots.length} date(s) selected`
    : "Select one or more dates";

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-center p-4 sm:p-6 lg:p-8">
      {/* Notification */}
      {notification.message && (
        <div className={`fixed top-5 left-1/2 -translate-x-1/2 px-6 py-3 rounded-lg shadow-lg text-white z-50 flex items-center gap-3
          ${notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}
        >
          {notification.type === 'success' ? <CheckCircleIcon className="h-6 w-6"/> : <ExclamationCircleIcon className="h-6 w-6"/>}
          {notification.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-7xl" noValidate>
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Create New Experience</h2>
        
        <div className="flex flex-col lg:flex-row lg:space-x-8">
          {/* Left Column */}
          <div className="lg:w-1/2 space-y-6">
            {/* ... Title, Description, Location, ImageUpload ... */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Title</label>
              <div className="relative">
                <PlusCircleIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="e.g. Italian Cooking Class" className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg"/>
              </div>
              {renderError("title")}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Description</label>
              <textarea name="description" value={form.description} onChange={handleChange} placeholder="Tell us about your experience..." rows={6} className="w-full p-3 border border-gray-300 rounded-lg"/>
              {renderError("description")}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Location</label>
              <div className="relative">
                <MapPinIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input type="text" name="location" value={form.location} onChange={handleChange} placeholder="e.g. Rome, Italy" className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg"/>
              </div>
              {renderError("location")}
            </div>
            <ImageUpload selectedFiles={selectedFiles} onFileChange={handleFileChange} onFileRemove={handleFileRemove} />
            {renderError("images")}
          </div>

          {/* Vertical Line Separator */}
          <div className="hidden lg:block border-r border-gray-200 mx-4"></div>

          {/* Right Column */}
          <div className="lg:w-1/2 space-y-6 mt-6 lg:mt-0">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Add Available Time Slots</label>
              <div className="p-4 border border-gray-200 rounded-lg space-y-4 bg-gray-50">
                {/* --- DATE PICKER INPUT --- */}
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Date(s)</label>
                  <div className="relative" ref={pickerRef}>
                    <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                    <input
                      type="text"
                      readOnly
                      value={datePickerDisplayValue}
                      onClick={() => setIsPickerOpen(true)}
                      placeholder="Select one or more dates"
                      className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2 cursor-pointer"
                    />
                    {/* --- POPOVER CALENDAR & CAPACITY EDITOR --- */}
                    {isPickerOpen && (
                      <div className="absolute z-10 top-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg p-4 space-y-4">
                        <DayPicker
                          mode="multiple"
                          min={0}
                          selected={selectedSlots.map(s => s.date)}
                          onSelect={handleDateSelect}
                          fromDate={new Date()}
                        />
                        {/* NEW: Capacity editor section */}
                        {selectedSlots.length > 0 && (
                          <div className="border-t border-gray-200 pt-4 space-y-3">
                            <h4 className="text-sm font-semibold text-gray-800">Set Capacity for Selected Dates</h4>
                            <div className="max-h-36 overflow-y-auto space-y-2 pr-2">
                              {selectedSlots.sort((a, b) => a.date - b.date).map((slot) => (
                                <div key={slot.date.toISOString()} className="flex items-center justify-between gap-4">
                                  <span className="text-sm text-gray-700">{format(slot.date, 'E, LLL dd')}</span>
                                  <input
                                    type="number"
                                    min="1"
                                    value={slot.capacity}
                                    onChange={(e) => handleCapacityChange(slot.date, e.target.value)}
                                    className="w-20 border border-gray-300 rounded-md p-1 text-sm text-center"
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* --- TIME INPUTS --- */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <label className="text-xs font-medium text-gray-600 block mb-1">Start Time</label>
                    <div className="relative">
                      <ClockIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400"/>
                      <input type="time" value={newSlotTimes.startTime} onChange={(e) => handleNewSlotTimeChange('startTime', e.target.value)} className="w-full border border-gray-300 rounded-lg pl-10 pr-2 py-2"/>
                    </div>
                  </div>
                  <div className="flex-1">
                    <label className="text-xs font-medium text-gray-600 block mb-1">End Time</label>
                    <div className="relative">
                      <ClockIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400"/>
                      <input type="time" value={newSlotTimes.endTime} onChange={(e) => handleNewSlotTimeChange('endTime', e.target.value)} className="w-full border border-gray-300 rounded-lg pl-10 pr-2 py-2"/>
                    </div>
                  </div>
                </div>

                {slotError && <p className="text-red-600 text-sm mt-2">{slotError}</p>}
                
                <button type="button" onClick={handleAddSlots} className="w-full py-2 px-4 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 flex items-center justify-center gap-2">
                  <PlusCircleIcon className="w-5 h-5" />
                  Add Time Slot(s)
                </button>
              </div>
              {renderError("availableSlots")}
            </div>
            
            {/* Scheduled Slots List */}
            {/* ... Your existing list rendering ... */}
            <div>
              {form.availableSlots.length > 0 && (
                <>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Scheduled Time Slots</label>
                  <ul className="space-y-2 max-h-48 overflow-y-auto pr-2">
                    {form.availableSlots.map((slot) => (
                      <li key={slot.id} className="bg-gray-100 p-3 rounded-lg flex items-center justify-between gap-2">
                        <div className="flex items-center gap-3 flex-wrap">
                          <CalendarIcon className="w-5 h-5 text-indigo-600"/>
                          <span className="font-semibold text-gray-800">{new Date(slot.date + 'T00:00:00').toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric'})}</span>
                          <span className="text-gray-600">{formatTimeForDisplay(slot.startTime)} - {formatTimeForDisplay(slot.endTime)} (Capacity: {slot.capacity})</span>
                        </div>
                        <button type="button" onClick={() => handleDeleteSlot(slot.id)} className="text-red-500 hover:text-red-700 p-1">
                          <TrashIcon className="w-5 h-5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
            
            {/* Category, Session Types, and Price Fields */}
            {/* ... The rest of your form ... */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">Category</label>
                  <div className="relative">
                    <TagIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <select
                        name="categoryId"
                        value={form.categoryId}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg bg-white"
                    >
                      <option value="">Select a category</option>
                      {categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.name}
                          </option>
                      ))}
                    </select>
                  </div>
                  {renderError("categoryId")}
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Session Types</label>
                  <div className="flex gap-6 mt-2">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" checked={form.sessionTypes.includes("GROUP")} onChange={() => handleCheckboxChange("GROUP")} className="form-checkbox h-5 w-5 text-indigo-600"/>
                      <UserGroupIcon className="w-5 h-5 text-gray-500" />
                      <span className="text-gray-700">Group</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" checked={form.sessionTypes.includes("PRIVATE")} onChange={() => handleCheckboxChange("PRIVATE")} className="form-checkbox h-5 w-5 text-indigo-600"/>
                      <UserIcon className="w-5 h-5 text-gray-500" />
                      <span className="text-gray-700">Private</span>
                    </label>
                  </div>
                  {renderError("sessionTypes")}
                </div>
              </div>
            {form.sessionTypes.includes("PRIVATE") && (
                <div>
                  <label className="text-sm font-medium text-gray-700 mt-2 block">Private Price (£)</label>
                  <div className="relative">
                    <CurrencyPoundIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input type="number" name="privatePrice" value={form.privatePrice} onChange={handleChange} placeholder="e.g. 200" className="w-full p-3 pl-10 border border-gray-300 rounded-lg" min="0.01" step="0.01"/>
                  </div>
                  {renderError("privatePrice")}
                </div>
            )}
            {form.sessionTypes.includes("GROUP") && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Group Price/Person (£)</label>
                    <div className="relative">
                      <CurrencyPoundIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input type="number" name="groupPricePerPerson" value={form.groupPricePerPerson} onChange={handleChange} placeholder="e.g. 50" className="w-full p-3 pl-10 border border-gray-300 rounded-lg" min="0.01" step="0.01"/>
                    </div>
                    {renderError("groupPricePerPerson")}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700">Min Group Attendees</label>
                    <div className="relative">
                      <UserPlusIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input type="number" name="groupMinAttendees" value={form.groupMinAttendees} onChange={handleChange} placeholder="e.g. 2" className="w-full p-3 pl-10 border border-gray-300 rounded-lg" min="2"/>
                    </div>
                    {renderError("groupMinAttendees")}
                  </div>
                </div>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <button type="submit" disabled={isUploading} className="w-full py-4 px-6 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 flex items-center justify-center gap-2 disabled:bg-indigo-400 disabled:cursor-not-allowed">
            {isUploading ? "Submitting..." : ( <> <PlusCircleIcon className="w-6 h-6" /> Submit Experience </> )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateExperienceForm;
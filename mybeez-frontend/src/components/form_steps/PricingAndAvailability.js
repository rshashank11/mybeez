import React, { useState } from 'react';
import {
    CheckSquare, Square, Trash, PlusCircle, Pencil, FloppyDisk, CurrencyGbp, Users
} from '@phosphor-icons/react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { format, addDays } from 'date-fns';

// Sets the number of days from today that will be disabled for admin approval.
const ADMIN_APPROVAL_DAYS = 3;

const PricingAndAvailability = ({
                                    durationInHours, formData, handleChange, handleSessionTypeChange,
                                    addAvailabilitySlot, deleteAvailabilitySlot, handleUpdateSlot,
                                    onNext, onBack,
                                }) => {
    // Manages the state for a new, unsaved availability slot.
    const [newSlot, setNewSlot] = useState({ startTime: '09:00', endTime: '12:00', capacity: '10' });
    // Manages the array of dates selected in the DayPicker component.
    const [selectedDates, setSelectedDates] = useState([]);
    // Manages error messages related to adding new slots.
    const [slotError, setSlotError] = useState('');
    // Manages the index of the slot currently being edited, or null if none.
    const [editingSlotIndex, setEditingSlotIndex] = useState(null);
    // Manages validation error messages for the main form submission.
    const [error, setError] = useState('');

    // Calculates the first date that can be selected by the host.
    const today = new Date();
    const firstSelectableDate = addDays(today, ADMIN_APPROVAL_DAYS);
    const oneYearFromNow = addDays(today, 365);

    // Calculates the difference in minutes between two time strings (HH:mm).
    const calculateDurationInMinutes = (startTime, endTime) => {
        if (!startTime || !endTime) return 0;
        const start = new Date(`1970-01-01T${startTime}:00`);
        const end = new Date(`1970-01-01T${endTime}:00`);
        if (end <= start) return -1; // Returns -1 for invalid or overnight time ranges.
        const diffMs = end.getTime() - start.getTime();
        return diffMs / 60000; // Converts milliseconds to minutes.
    };

    // Updates the state for the new slot form fields.
    const handleNewSlotChange = (e) => {
        setNewSlot(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    // Validates and adds new availability slots based on selected dates.
    const handleAddSlots = () => {
        if (selectedDates.length === 0) {
            setSlotError('Please select at least one date from the calendar.');
            return;
        }
        if (!newSlot.startTime || !newSlot.endTime || !newSlot.capacity) {
            setSlotError('Please set a time and capacity.');
            return;
        }

        const requiredDurationInHours = parseFloat(durationInHours);
        const requiredDurationInMinutes = requiredDurationInHours * 60;
        const slotDurationInMinutes = calculateDurationInMinutes(newSlot.startTime, newSlot.endTime);

        if (isNaN(requiredDurationInMinutes) || requiredDurationInMinutes <= 0) {
            setSlotError('Please specify a valid experience duration before adding slots (you may need to go back a step).');
            return;
        }

        if (slotDurationInMinutes !== requiredDurationInMinutes) {
            setSlotError(`Slot duration (${slotDurationInMinutes / 60} hour(s)) must match the experience duration of ${requiredDurationInHours} hour(s).`);
            return;
        }

        // Checks if an identical slot (date, start time, end time) already exists.
        for (const date of selectedDates) {
            const formattedDate = format(date, 'yyyy-MM-dd');
            const isDuplicate = formData.availabilitySlots.some(
                slot => slot.date === formattedDate && slot.startTime === newSlot.startTime && slot.endTime === newSlot.endTime
            );

            if (isDuplicate) {
                setSlotError(`The slot for ${formattedDate} at ${newSlot.startTime} already exists.`);
                return;
            }
        }

        setSlotError('');
        selectedDates.forEach(date => {
            addAvailabilitySlot({ ...newSlot, date: format(date, 'yyyy-MM-dd') });
        });
        setSelectedDates([]);
    };

    // Validates the main pricing and availability form before proceeding.
    const handleContinue = () => {
        setError('');
        let isValid = true;
        let errorMessage = '';

        if (formData.sessionTypes.length === 0) {
            errorMessage = 'Please select at least one session type.';
            isValid = false;
        }

        if (formData.availabilitySlots.length === 0) {
            errorMessage = 'Please add at least one availability slot.';
            isValid = false;
        }

        if (formData.sessionTypes.includes('GROUP')) {
            if (!formData.groupPricePerPerson || parseFloat(formData.groupPricePerPerson) < 1) {
                errorMessage = 'Group price must be at least £1.';
                isValid = false;
            }
        }

        if (formData.sessionTypes.includes('PRIVATE')) {
            if (!formData.privatePrice || parseFloat(formData.privatePrice) < 1) {
                errorMessage = 'Private price must be at least £1.';
                isValid = false;
            }
        }

        if (isValid) {
            onNext();
        } else {
            setError(errorMessage);
        }
    };

    return (
        <div className="animate-fade-in max-w-3xl">
            <h2 className="text-3xl font-bold text-gray-900">Pricing & Availability</h2>
            <p className="text-md text-gray-600 mt-2">Define your session types, pricing, and schedule.</p>

            <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-700">Session Types</h3>
                <div className="mt-4 space-y-3">
                    <label className="flex items-center cursor-pointer p-3 border-2 border-transparent rounded-lg hover:bg-gray-50">
                        <input type="checkbox" className="hidden" checked={formData.sessionTypes.includes('GROUP')} onChange={() => handleSessionTypeChange('GROUP')} />
                        {formData.sessionTypes.includes('GROUP') ? <CheckSquare size={24} weight="fill" className="text-blue-600" /> : <Square size={24} className="text-gray-400" />}
                        <span className="ml-3 text-gray-700">Group Session (Price for each person)</span>
                    </label>
                    <label className="flex items-center cursor-pointer p-3 border-2 border-transparent rounded-lg hover:bg-gray-50">
                        <input type="checkbox" className="hidden" checked={formData.sessionTypes.includes('PRIVATE')} onChange={() => handleSessionTypeChange('PRIVATE')} />
                        {formData.sessionTypes.includes('PRIVATE') ? <CheckSquare size={24} weight="fill" className="text-blue-600" /> : <Square size={24} className="text-gray-400" />}
                        <span className="ml-3 text-gray-700">Private Session (Price for the session)</span>
                    </label>
                </div>
            </div>

            {formData.sessionTypes.includes('GROUP') && (
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
                    <div>
                        <label htmlFor="groupPricePerPerson" className="text-lg font-semibold text-gray-700">Group Price/Person (£)</label>
                        <div className="relative mt-2">
                            <CurrencyGbp size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="number"
                                id="groupPricePerPerson"
                                name="groupPricePerPerson"
                                value={formData.groupPricePerPerson}
                                onChange={(e) => handleChange(e)}
                                className="w-full p-3 pl-10 border rounded-lg"
                            />
                        </div>
                    </div>
                </div>
            )}

            {formData.sessionTypes.includes('PRIVATE') && (
                <div className="mt-6 animate-fade-in">
                    <label htmlFor="privatePrice" className="text-lg font-semibold text-gray-700">Private Session Price (£)</label>
                    <div className="relative mt-2">
                        <CurrencyGbp size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="number"
                            id="privatePrice"
                            name="privatePrice"
                            value={formData.privatePrice}
                            onChange={(e) => handleChange(e)}
                            className="w-full p-3 pl-10 border rounded-lg"
                        />
                    </div>
                </div>
            )}

            <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-700">Set Your Availability</h3>
                <p className="text-sm text-gray-500 mt-1">Select dates on the calendar. Dates within the next {ADMIN_APPROVAL_DAYS} days are disabled to allow for admin review.</p>
                <div className="mt-4 p-4 border rounded-xl flex justify-center">
                    <DayPicker
                        mode="multiple"
                        selected={selectedDates}
                        onSelect={setSelectedDates}
                        // Disables past dates and dates within the approval window.
                        fromDate={firstSelectableDate}
                        toDate={oneYearFromNow}
                        disabled={{ before: firstSelectableDate }}
                        defaultMonth={firstSelectableDate}
                    />
                </div>
                <div className="p-4 mt-2 border rounded-lg bg-gray-50 grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                    <div><label className="text-xs font-medium">Start Time</label><input type="time" name="startTime" value={newSlot.startTime} onChange={handleNewSlotChange} className="w-full p-2 border rounded-md" /></div>
                    <div><label className="text-xs font-medium">End Time</label><input type="time" name="endTime" value={newSlot.endTime} onChange={handleNewSlotChange} className="w-full p-2 border rounded-md" /></div>
                    <div><label className="text-xs font-medium">Capacity</label><input type="number" name="capacity" value={newSlot.capacity} onChange={handleNewSlotChange} className="w-full p-2 border rounded-md" /></div>
                </div>
                {slotError && <p className="text-red-500 text-sm mt-2">{slotError}</p>}
                <button onClick={handleAddSlots} className="w-full mt-4 bg-blue-100 text-blue-800 font-semibold py-2 rounded-lg hover:bg-blue-200 flex items-center justify-center gap-2"><PlusCircle size={20} /> Add Slots for Selected Dates</button>
            </div>

            {formData.availabilitySlots.length > 0 && (
                <div className="mt-6">
                    <h4 className="text-md font-semibold mb-2">Added Slots</h4>
                    <div className="space-y-2">
                        {formData.availabilitySlots.map((slot, index) => (
                            <div key={index} className="flex justify-between items-center bg-white p-3 border rounded-lg shadow-sm">
                                {editingSlotIndex === index ? (
                                    <div className="flex items-center gap-2 flex-1">
                                        <input type="date" value={slot.date} onChange={(e) => handleUpdateSlot(index, 'date', e.target.value)} className="w-full p-1 border rounded-md text-sm" />
                                        <input type="time" value={slot.startTime} onChange={(e) => handleUpdateSlot(index, 'startTime', e.target.value)} className="w-full p-1 border rounded-md text-sm" />
                                        <input type="time" value={slot.endTime} onChange={(e) => handleUpdateSlot(index, 'endTime', e.target.value)} className="w-full p-1 border rounded-md text-sm" />
                                        <input type="number" value={slot.capacity} onChange={(e) => handleUpdateSlot(index, 'capacity', e.target.value)} className="w-20 p-1 border rounded-md text-sm" />
                                    </div>
                                ) : (
                                    <p className="text-sm text-gray-800">
                                        <span className="font-semibold">{new Date(slot.date + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                                        <span className="text-gray-500 mx-2">|</span>{slot.startTime} - {slot.endTime}
                                        <span className="text-gray-500 mx-2">|</span>Capacity: {slot.capacity}
                                    </p>
                                )}
                                <div className="flex items-center gap-1 ml-4">
                                    {editingSlotIndex === index ? (
                                        <button onClick={() => setEditingSlotIndex(null)} className="text-green-500 hover:text-green-700 p-1"><FloppyDisk size={20} /></button>
                                    ) : (
                                        <button onClick={() => setEditingSlotIndex(index)} className="text-blue-500 hover:text-blue-700 p-1"><Pencil size={20} /></button>
                                    )}
                                    <button onClick={() => deleteAvailabilitySlot(index)} className="text-red-500 hover:text-red-700 p-1"><Trash size={20} /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {error && <p className="text-red-500 font-semibold mt-6 text-center">{error}</p>}

            <div className="mt-12 flex justify-between">
                <button onClick={onBack} className="bg-gray-200 text-gray-800 font-semibold py-3 px-6 rounded-lg text-sm hover:bg-gray-300">Back</button>
                <button onClick={handleContinue} className="bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg text-sm hover:bg-blue-700">Save and Continue</button>
            </div>
        </div>
    );
};

export default PricingAndAvailability;
import React, { useState } from 'react';
import moment from 'moment';
import { Clock } from '@phosphor-icons/react';
import CalendarModal from "./CalendarModal"; // Assuming this is the correct path

const AddEntryModal = ({
                           isOpen,
                           onClose,
                           selectedSlot,
                           formData,
                           setFormData,
                           onSubmit
                       }) => {
    // State to hold the validation error for the title field
    const [error, setError] = useState('');

    const handleSubmit = () => {
        // 1. Perform validation before submitting
        if (!formData.title.trim()) {
            setError('Please enter a title for your entry.');
            return; // Stop the submission
        }

        // 2. If validation passes, clear any previous errors and submit
        setError('');
        onSubmit(formData);
    };

    return (
        <CalendarModal
            isOpen={isOpen}
            onClose={onClose}
            title="Add Personal Entry"
        >
            <div className="space-y-4">
                <div className="text-sm text-gray-600 mb-4 flex items-center">
                    <Clock size={16} className="mr-1" />
                    {selectedSlot && (
                        <>
                            {moment(selectedSlot.start).format('MMM D, YYYY')} •
                            {moment(selectedSlot.start).format('HH:mm')} - {moment(selectedSlot.end).format('HH:mm')}
                        </>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Title <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`}
                        placeholder="Enter event title"
                    />
                    {/* 3. Conditionally render the error message below the input */}
                    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Description
                    </label>
                    <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        rows="3"
                        placeholder="Enter event description (optional)"
                    />
                </div>

                <div className="flex gap-3 pt-2">
                    <button
                        onClick={handleSubmit} // Call the local validation handler
                        className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        Create Entry
                    </button>
                    <button
                        onClick={onClose}
                        className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </CalendarModal>
    );
};

export default AddEntryModal;
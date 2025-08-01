import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- CONFIGURATION & ICONS ---
const MAX_CHARS = 1000;
const MIN_CHARS = 10;

const CloseIcon = ({ className = 'w-6 h-6' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

// --- Animation Variants ---
const backdropVariants = {
    visible: { opacity: 1 },
    hidden: { opacity: 0 },
};

const modalVariants = {
    hidden: { y: "-50%", x: "-50%", opacity: 0, scale: 0.9 },
    visible: { y: "-50%", x: "-50%", opacity: 1, scale: 1, transition: { duration: 0.3, ease: 'easeOut' } },
    exit: { y: "-50%", x: "-50%", opacity: 0, scale: 0.9, transition: { duration: 0.2, ease: 'easeIn' } },
};

const MessageHostModal = ({ isOpen, onClose, host }) => {
    const localStorageKey = `draft_message_to_host_${host?.id}`;
    const [message, setMessage] = useState('');

    // Validation Logic
    const trimmedMessage = message.trim();
    const isMessageTooShort = trimmedMessage.length > 0 && trimmedMessage.length < MIN_CHARS;
    const isSendDisabled = trimmedMessage.length < MIN_CHARS || trimmedMessage.length > MAX_CHARS;

    // The modal no longer clears the state when the modal closes
    useEffect(() => {
        if (isOpen && host?.id) {
            const savedDraft = localStorage.getItem(localStorageKey);
            if (savedDraft) {
                setMessage(savedDraft);
            } else {
                // If there's no draft, ensure the state is clear when opening
                setMessage('');
            }
        }
    }, [isOpen, host, localStorageKey]);

    // This effect correctly saves the draft as the user types
    useEffect(() => {
        // Only save if a host exists and the modal is open
        if (isOpen && host?.id) {
            localStorage.setItem(localStorageKey, message);
        }
    }, [message, isOpen, host, localStorageKey]);

    const handleMessageChange = (e) => {
        setMessage(e.target.value.slice(0, MAX_CHARS));
    };

    const handleSendMessage = () => {
        if (isSendDisabled) return;

        console.log(`Sending message to host ${host.id}:`, message);
        //For now
        alert('Message sending functionality is a work in progress!');

        // Clear draft and state AFTER sending
        localStorage.removeItem(localStorageKey);
        setMessage('');
        onClose();
    };

    const handleClose = () => {
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        key="backdrop"
                        variants={backdropVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        onClick={handleClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                    />

                    <motion.div
                        key="modal"
                        variants={modalVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="fixed top-1/2 left-1/2 w-[90%] max-w-lg bg-white rounded-2xl shadow-2xl p-6 z-50"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="modal-title"
                    >
                        <header className="flex justify-between items-center mb-4 pb-4 border-b border-slate-200">
                            <h2 id="modal-title" className="text-xl font-bold text-slate-800">
                                Message {host?.firstName || 'the Host'}
                            </h2>
                            <button
                                onClick={handleClose}
                                className="p-1 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
                                aria-label="Close modal"
                            >
                                <CloseIcon />
                            </button>
                        </header>

                        <main className="flex flex-col space-y-2">
                            <label htmlFor="message-input" className="font-semibold text-slate-700">
                                Your Question
                            </label>
                            <textarea
                                id="message-input"
                                rows="6"
                                value={message}
                                onChange={handleMessageChange}
                                placeholder={`Have a question about the experience? Ask ${host?.firstName} anything...`}
                                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow duration-200 resize-y"
                            />
                            <div className="flex justify-between items-center text-sm px-1">
                                {isMessageTooShort ? (
                                    <p className="text-red-600 font-medium">
                                        Please enter at least {MIN_CHARS} characters.
                                    </p>
                                ) : (
                                    <p>&nbsp;</p>
                                )}
                                <p className={`font-medium ${message.length > MAX_CHARS ? 'text-red-600' : 'text-slate-500'}`}>
                                    {message.length}/{MAX_CHARS}
                                </p>
                            </div>
                        </main>

                        <footer className="mt-4 flex justify-end">
                            <motion.button
                                onClick={handleSendMessage}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                disabled={isSendDisabled}
                                className="py-2.5 px-6 text-white font-bold rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 focus:outline-none focus:ring-4 focus:ring-blue-300 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Send
                            </motion.button>
                        </footer>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default MessageHostModal;

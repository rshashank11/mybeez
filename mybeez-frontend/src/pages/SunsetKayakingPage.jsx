import React, { useState, useEffect } from 'react';
import * as Icons from 'react-icons/hi2';
import { FaFacebookF, FaTwitter, FaWhatsapp, FaEnvelope, FaCopy, FaFacebookMessenger } from 'react-icons/fa';

export default function SunsetKayakingPage() {
    const [experience, setExperience] = useState(null);
    const [selectedPeople, setSelectedPeople] = useState(2);
    const [isOpen, setIsOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [shareOpen, setShareOpen] = useState(false);

    useEffect(() => {
        fetch('http://localhost:8080/api/experiencess')
            .then(res => res.json())
            .then(data => {
                const kayak = data.find(exp => exp.title === "Sunset Kayaking");
                if (kayak) {
                    kayak.imageGallery = [
                        "https://content.r9cdn.net/rimg/dimg/74/66/08ff43b2-city-833-1655deb6ec6.jpg?width=1200&height=630&xhint=3722&yhint=1560&crop=true",
                        "https://jerichobeachkayak.com/wp-content/uploads/2023/12/Tour_Sunset2.jpg",
                        "https://img.freepik.com/premium-photo/two-people-kayaking-lake-sunset_865967-27493.jpg",
                        "https://travel-buddies.com/wp-content/uploads/2024/08/1_langkawi-sunset-kayaking-adventure-with-nature-guide.jpg",
                        "https://th.bing.com/th/id/R.a84f50257ab42497a66132b7eaf3ba6d?rik=%2f5ky9rLBnK4cMQ&pid=ImgRaw&r=0"
                    ];
                    setExperience(kayak);
                    setSelectedPeople(kayak.groupMinAttendees);
                }
            })
            .catch(err => console.error("Failed to load experiences:", err));
    }, []);

    const totalPrice = experience ? selectedPeople * experience.groupPricePerPerson : 0;

    const openLightbox = (index) => {
        setCurrentIndex(index);
        setIsOpen(true);
    };
    const closeLightbox = () => setIsOpen(false);
    const nextImage = () => setCurrentIndex((currentIndex + 1) % (experience?.imageGallery.length || 1));
    const prevImage = () => setCurrentIndex((currentIndex - 1 + (experience?.imageGallery.length || 1)) % (experience?.imageGallery.length || 1));

    useEffect(() => {
        const handleKey = (e) => {
            if (!isOpen) return;
            if (e.key === 'ArrowRight') nextImage();
            if (e.key === 'ArrowLeft') prevImage();
            if (e.key === 'Escape') closeLightbox();
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [isOpen, currentIndex]);

    const shareUrl = window.location.href;

    const copyLink = () => {
        navigator.clipboard.writeText(shareUrl);
        alert("Link copied to clipboard!");
    };

    if (!experience) {
        return <div className="text-center py-20 text-lg">Loading experience...</div>;
    }

    return (
        <div className="max-w-7xl mx-auto px-6 py-8 text-gray-800">
            <h1 className="text-3xl font-semibold mb-4">
                {experience.title} in {experience.location}
            </h1>

            {/* Share & Save */}
            <div className="flex justify-end mb-4">
                <button
                    onClick={() => setShareOpen(true)}
                    className="flex items-center text-gray-600 hover:text-black mr-4"
                >
                    <Icons.HiOutlineShare className="w-5 h-5 mr-1" />
                    <span className="text-sm font-semibold">Share</span>
                </button>
                <button className="flex items-center text-gray-600 hover:text-black">
                    <Icons.HiOutlineHeart className="w-5 h-5 mr-1" />
                    <span className="text-sm font-semibold">Save</span>
                </button>
            </div>

            {/* Gallery */}
            <div className="flex gap-2 h-[500px] mb-8">
                <div className="flex-[1.2] rounded-xl overflow-hidden group cursor-pointer"
                     onClick={() => openLightbox(0)}>
                    <img
                        src={experience.imageGallery[0]}
                        alt="Main"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                </div>
                <div className="flex flex-col gap-2 flex-1">
                    <div className="flex gap-2 flex-1">
                        {experience.imageGallery.slice(1,3).map((img, i) => (
                            <div key={i} className="flex-1 rounded-xl overflow-hidden group cursor-pointer"
                                 onClick={() => openLightbox(i+1)}>
                                <img
                                    src={img}
                                    alt={`Small ${i+1}`}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                        ))}
                    </div>
                    <div className="flex gap-2 flex-1">
                        {experience.imageGallery.slice(3).map((img, i) => (
                            <div key={i} className="flex-1 rounded-xl overflow-hidden group cursor-pointer"
                                 onClick={() => openLightbox(i+3)}>
                                <img
                                    src={img}
                                    alt={`Small ${i+3}`}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Lightbox */}
            {isOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
                     onClick={closeLightbox}>
                    <div className="relative max-w-4xl w-full px-4" onClick={e => e.stopPropagation()}>
                        <button onClick={closeLightbox}
                                className="absolute top-2 right-4 text-white text-3xl hover:scale-110">×</button>
                        <img
                            src={experience.imageGallery[currentIndex]}
                            alt="Large view"
                            className="w-full max-h-[80vh] mx-auto rounded-lg object-contain"
                        />
                        <button onClick={prevImage}
                                className="absolute left-0 top-1/2 transform -translate-y-1/2 text-white text-4xl px-3 hover:scale-125">
                            ❮
                        </button>
                        <button onClick={nextImage}
                                className="absolute right-0 top-1/2 transform -translate-y-1/2 text-white text-4xl px-3 hover:scale-125">
                            ❯
                        </button>
                    </div>
                </div>
            )}

            {/* Share Modal */}
            {shareOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setShareOpen(false)}>
                    <div className="bg-white bg-opacity-80 backdrop-blur-md rounded-2xl p-6 w-full max-w-md shadow-xl" onClick={(e) => e.stopPropagation()}>
                        <h2 className="text-xl font-semibold mb-6">Share this place</h2>
                        <div className="grid grid-cols-2 gap-3">
                            <button onClick={copyLink} className="flex items-center justify-center border rounded-lg py-2 hover:bg-white hover:bg-opacity-90 transition">
                                <FaCopy className="mr-2 opacity-80" /> Copy Link
                            </button>
                            <a href={`mailto:?subject=Check this out&body=${shareUrl}`} className="flex items-center justify-center border rounded-lg py-2 hover:bg-white hover:bg-opacity-90 transition">
                                <FaEnvelope className="mr-2 opacity-80" /> Email
                            </a>
                            <a href={`https://wa.me/?text=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noreferrer" className="flex items-center justify-center border rounded-lg py-2 hover:bg-white hover:bg-opacity-90 transition">
                                <FaWhatsapp className="mr-2 text-green-600 opacity-80" /> WhatsApp
                            </a>
                            <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noreferrer" className="flex items-center justify-center border rounded-lg py-2 hover:bg-white hover:bg-opacity-90 transition">
                                <FaFacebookF className="mr-2 text-blue-600 opacity-80" /> Facebook
                            </a>
                            <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noreferrer" className="flex items-center justify-center border rounded-lg py-2 hover:bg-white hover:bg-opacity-90 transition">
                                <FaTwitter className="mr-2 text-sky-500 opacity-80" /> Twitter
                            </a>
                            <a href={`https://www.messenger.com/share?link=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noreferrer" className="flex items-center justify-center border rounded-lg py-2 hover:bg-white hover:bg-opacity-90 transition">
                                <FaFacebookMessenger className="mr-2 text-blue-500 opacity-80" /> Messenger
                            </a>
                        </div>
                        <button onClick={() => setShareOpen(false)} className="mt-6 w-full text-sm text-blue-600 hover:underline">
                            Close
                        </button>
                    </div>
                </div>
            )}

            {/* Description, reserve, ratings, map unchanged */}
            <div className="flex flex-col lg:flex-row gap-8 border-t pt-8">
                <div className="flex-1 space-y-6">
                    <div>
                        <h2 className="text-xl font-semibold mb-2">{experience.location}</h2>
                        <p className="text-sm text-gray-600">
                            {experience.sessionType} • {experience.durationMinutes} min • {experience.groupMinAttendees}-{experience.groupMaxAttendees} people
                        </p>
                        <div className="mt-2">
                            <span className="font-bold text-yellow-500">★ {experience.rating.toFixed(1)}</span>
                            <span className="text-sm text-gray-600"> • {experience.reviewsCount} reviews</span>
                        </div>
                    </div>
                    <div className="border-t pt-6 space-y-4">
                        <div className="flex items-start gap-4">
                            <Icons.HiOutlineKey className="w-6 h-6 text-gray-500" />
                            <div>
                                <h3 className="font-semibold">Self check-in</h3>
                                <p className="text-sm text-gray-600">Check yourself in with the lockbox.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <Icons.HiOutlineUsers className="w-6 h-6 text-gray-500" />
                            <div>
                                <h3 className="font-semibold">Group adventure</h3>
                                <p className="text-sm text-gray-600">Meet other travellers and share a boat.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <Icons.HiOutlineNoSymbol className="w-6 h-6 text-gray-500" />
                            <div>
                                <h3 className="font-semibold">Flexible cancellation</h3>
                                <p className="text-sm text-gray-600">Get a full refund if you change your mind.</p>
                            </div>
                        </div>
                    </div>
                    <div className="border-t pt-6">
                        <h3 className="text-lg font-semibold mb-2">About this experience</h3>
                        <p className="text-sm text-gray-700">{experience.description}</p>
                    </div>
                    <div className="border-t pt-6">
                        <h3 className="text-lg font-semibold mb-4">What’s included</h3>
                        <div className="grid grid-cols-2 gap-y-4 text-sm">
                            <div><Icons.HiOutlineTruck className="inline w-5 h-5 mr-2 text-gray-500" /> Kayak rental</div>
                            <div><Icons.HiOutlineUsers className="inline w-5 h-5 mr-2 text-gray-500" /> Local guide</div>
                            <div><Icons.HiOutlineShoppingBag className="inline w-5 h-5 mr-2 text-gray-500" /> Refreshments</div>
                            <div><Icons.HiOutlineCamera className="inline w-5 h-5 mr-2 text-gray-500" /> Photos included</div>
                            <div><Icons.HiOutlineCalendar className="inline w-5 h-5 mr-2 text-gray-500" /> Showers</div>
                            <div><Icons.HiOutlineHome className="inline w-5 h-5 mr-2 text-gray-500" /> Parking</div>
                        </div>
                    </div>
                </div>
                <div className="lg:w-96 w-full border rounded-xl shadow p-6 space-y-4 h-fit">
                    <div className="flex justify-between items-end">
                        <div>
                            <span className="text-xl font-bold">£{experience.groupPricePerPerson}</span>
                            <span className="text-sm text-gray-600"> per person</span>
                        </div>
                        <div className="text-sm text-pink-600 font-semibold">Rare find! Usually booked</div>
                    </div>
                    <div className="border rounded-lg p-4 space-y-3 text-sm">
                        <label className="font-semibold block mb-1">Number of people</label>
                        <select className="border rounded p-2 w-full"
                                value={selectedPeople}
                                onChange={(e) => setSelectedPeople(Number(e.target.value))}>
                            {Array.from({ length: experience.groupMaxAttendees - experience.groupMinAttendees + 1 }, (_, i) => (
                                <option key={i} value={experience.groupMinAttendees + i}>
                                    {experience.groupMinAttendees + i}
                                </option>
                            ))}
                        </select>
                    </div>
                    <button className="bg-[#ff385c] w-full text-white font-semibold py-3 rounded-lg hover:opacity-90 transition">
                        Reserve
                    </button>
                    <div className="text-sm text-gray-600">
                        <div className="flex justify-between">
                            <span>£{experience.groupPricePerPerson} x {selectedPeople}</span>
                            <span>£{totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-semibold border-t pt-2 mt-2">
                            <span>Total</span>
                            <span>£{totalPrice.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="border-t mt-12 pt-8">
                <h3 className="text-xl font-semibold mb-2">Where you’ll be</h3>
                <p className="text-sm text-gray-600 mb-4">Brighton, England, United Kingdom</p>
                <div className="rounded-xl overflow-hidden shadow-lg">
                    <iframe
                        title="Location Map"
                        width="100%"
                        height="400"
                        frameBorder="0"
                        style={{ border: 0 }}
                        src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBcIkX9V9VbeE_86MKyJE1OpOTkozFvQwA&q=${encodeURIComponent(experience.location)}`}

                        allowFullScreen
                    ></iframe>
                </div>
            </div>
        </div>
    );
}

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import FormStepper from '../components/FormStepper';
import Basics from '../components/form_steps/Basics';
import Itinerary from '../components/form_steps/Itinerary';
import Photos from '../components/form_steps/Photos';
import PricingAndAvailability from '../components/form_steps/PricingAndAvailability';
import Publish from '../components/form_steps/Publish';

const CreateExperiencePage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const [masterFormData, setMasterFormData] = useState({
    basics: {
      title: '',
      category: { id: null, name: '' }, // Store both ID and name
    },
    itinerary: {
      description: '',
      location: '', // For now a simple string, will be an object later
      duration: '2',
    },
    photos: [],
    pricing: {
      sessionTypes: [],
      groupPricePerPerson: '',
      privatePrice: '',
      groupMinAttendees: 2,
      availabilitySlots: [],
    },
  });

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(prev => prev + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(prev => prev - 1);
  };

  const handleMasterChange = (stepName, event) => {
    const { name, value } = event.target;
    setMasterFormData(prev => ({
      ...prev,
      [stepName]: { ...prev[stepName], [name]: value },
    }));
  };
  
  const handleCategorySelect = (categoryObject) => {
    setMasterFormData(prev => ({
      ...prev,
      basics: { ...prev.basics, category: categoryObject },
    }));
  };

  const addMediaItem = (itemData) => {
    setMasterFormData(prev => ({
      ...prev,
      photos: [...prev.photos, ...Array.from(itemData)]
    }));
  };

  const deleteMediaItem = (indexToRemove) => {
    setMasterFormData(prev => ({
      ...prev,
      photos: prev.photos.filter((_, index) => index !== indexToRemove),
    }));
  };
  
  const handleSessionTypeChange = (sessionType) => {
    setMasterFormData(prev => {
      const currentTypes = prev.pricing.sessionTypes;
      const newTypes = currentTypes.includes(sessionType)
        ? currentTypes.filter(type => type !== sessionType)
        : [...currentTypes, sessionType];
      return { ...prev, pricing: { ...prev.pricing, sessionTypes: newTypes } };
    });
  };

  const addAvailabilitySlot = (slot) => {
    setMasterFormData(prev => ({
      ...prev,
      pricing: { ...prev.pricing, availabilitySlots: [...prev.pricing.availabilitySlots, slot] },
    }));
  };

  const deleteAvailabilitySlot = (indexToRemove) => {
    setMasterFormData(prev => ({
      ...prev,
      pricing: { ...prev.pricing, availabilitySlots: prev.pricing.availabilitySlots.filter((_, i) => i !== indexToRemove) },
    }));
  };

  const handleUpdateSlot = (indexToUpdate, field, value) => {
    setMasterFormData(prev => ({
      ...prev,
      pricing: {
        ...prev.pricing,
        availabilitySlots: prev.pricing.availabilitySlots.map((slot, i) => 
          i === indexToUpdate ? { ...slot, [field]: value } : slot
        ),
      },
    }));
  };
  const deleteMediaFile = (indexToRemove) => {
    setMasterFormData(prevData => ({
      ...prevData,
      photos: prevData.photos.filter((_, index) => index !== indexToRemove)
    }));
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    const backendUrl = process.env.REACT_APP_BACKEND_URL;
    const cloudName = process.env.REACT_APP_CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.REACT_APP_CLOUDINARY_API_KEY;

    try {
      const uploadPromises = masterFormData.photos.map(async (file) => {
        const { data: signData } = await axios.post(`${backendUrl}/cloudinary/sign`);
        const formData = new FormData();
        formData.append('file', file);
        formData.append('api_key', apiKey);
        formData.append('timestamp', signData.timestamp);
        formData.append('signature', signData.signature);
        const response = await axios.post(`https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`, formData);
        return { url: response.data.secure_url, publicId: response.data.public_id };
      });

      const uploadedImages = await Promise.all(uploadPromises);

      const finalPayload = {
        title: masterFormData.basics.title,
        description: masterFormData.itinerary.description,
        location: {
          address: masterFormData.itinerary.location, // Simplified for now
          city: '', postcode: '', latitude: 0.0, longitude: 0.0,
        },
        durationInMinutes: parseInt(masterFormData.itinerary.duration) * 60,
        categoryId: masterFormData.basics.category.id,
        sessionTypes: masterFormData.pricing.sessionTypes,
        groupPricePerPerson: masterFormData.pricing.groupPricePerPerson || null,
        privatePrice: masterFormData.pricing.privatePrice || null,
        groupMinAttendees: masterFormData.pricing.groupMinAttendees || null,
        images: uploadedImages,
        availableSlots: masterFormData.pricing.availabilitySlots,
      };

      await axios.post(`${backendUrl}/experiences`, finalPayload, { withCredentials: true });
      
      alert('Experience submitted successfully!');
      navigate('/host/dashboard');

    } catch (err) {
      alert('Something went wrong during submission.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return <Basics formData={masterFormData.basics} handleChange={handleMasterChange} handleCategorySelect={handleCategorySelect} onNext={handleNext} />;
      case 2:
        return <Itinerary formData={masterFormData.itinerary} handleChange={handleMasterChange} onNext={handleNext} onBack={handleBack} />;
      case 3:
        return <Photos mediaItems={masterFormData.photos} onFileUpload={addMediaItem} onFileRemove={deleteMediaItem} onNext={handleNext} onBack={handleBack} />;
      case 4:
        return <PricingAndAvailability formData={masterFormData.pricing} handleChange={handleMasterChange} handleSessionTypeChange={handleSessionTypeChange} addAvailabilitySlot={addAvailabilitySlot} deleteAvailabilitySlot={deleteAvailabilitySlot} handleUpdateSlot={handleUpdateSlot} onNext={handleNext} onBack={handleBack} />;
      case 5:
        return <Publish formData={masterFormData} isSubmitting={isSubmitting} onSubmit={handleFinalSubmit} onBack={handleBack} />;
      default:
        return <Basics formData={masterFormData.basics} handleChange={handleMasterChange} handleCategorySelect={handleCategorySelect} onNext={handleNext} />;
    }
  };
  
  const totalSteps = 5;

  return (
    <div className="flex h-screen bg-white">
      <FormStepper currentStep={currentStep} totalSteps={totalSteps} />
      <main className="flex-1 p-8 sm:p-12 overflow-y-auto">
        {renderCurrentStep()}
      </main>
    </div>
  );
};

export default CreateExperiencePage;
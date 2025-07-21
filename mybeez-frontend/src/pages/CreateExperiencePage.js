import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormStepper from '../components/FormStepper';
import Basics from '../components/form_steps/Basics';
import Itinerary from '../components/form_steps/Itinerary';
import Photos from '../components/form_steps/Photos';
import PricingAndAvailability from '../components/form_steps/PricingAndAvailability';
import Publish from '../components/form_steps/Publish';
import ExperienceService from '../services/experience.service';

const CreateExperiencePage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const mainContentRef = useRef(null);

  const [masterFormData, setMasterFormData] = useState({
    basics: {
      title: '',
      category: { id: null, name: '' },
      tags: [],
    },
    itinerary: {
      description: '',
      location: '',
      duration: '1',
    },
    photos: [],
    pricing: {
      sessionTypes: [],
      groupPricePerPerson: '',
      privatePrice: '',
      availabilitySlots: [],
    },
  });

  useEffect(() => {
    if (mainContentRef.current) {
        mainContentRef.current.scrollTo(0, 0);
    }
}, [currentStep]);

  const handleNext = () => currentStep < 5 && setCurrentStep(prev => prev + 1);
  const handleBack = () => currentStep > 1 && setCurrentStep(prev => prev - 1);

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

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    try {
      await ExperienceService.createExperience(masterFormData);
      alert('Experience submitted successfully!');
      navigate('/host/dashboard');
    } catch (err) {
      alert('Something went wrong during submission. Please check the console for details.');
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
        return <PricingAndAvailability formData={masterFormData.pricing} durationInHours={masterFormData.itinerary.duration} handleChange={handleMasterChange} handleSessionTypeChange={handleSessionTypeChange} addAvailabilitySlot={addAvailabilitySlot} deleteAvailabilitySlot={deleteAvailabilitySlot} handleUpdateSlot={handleUpdateSlot} onNext={handleNext} onBack={handleBack} />;
      case 5:
        return <Publish formData={masterFormData} isSubmitting={isSubmitting} onSubmit={handleFinalSubmit} onBack={handleBack} />;
      default:
        return <Basics formData={masterFormData.basics} handleChange={handleMasterChange} handleCategorySelect={handleCategorySelect} onNext={handleNext} />;
    }
  };

  const totalSteps = 5;

  return (
    <div className="flex h-[90vh] bg-white">
      <FormStepper currentStep={currentStep} totalSteps={totalSteps} />
      <main ref={mainContentRef} className="flex-1 sm:p-12 overflow-y-auto">
        {renderCurrentStep()}
      </main>
    </div>
  );
};

export default CreateExperiencePage;
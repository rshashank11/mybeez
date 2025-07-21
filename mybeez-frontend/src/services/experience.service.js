import axios from 'axios';
import api from './api';

/**
 * Handles the complete process of creating a new experience.
 * 1. Uploads images to Cloudinary after getting a signature from the backend.
 * 2. Submits the final, structured payload to the backend.
 * @param {object} masterFormData - The complete form state from the parent component.
 * @returns {Promise} An Axios promise for the final creation request.
 */
const createExperience = async (masterFormData) => {
  const cloudName = process.env.REACT_APP_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.REACT_APP_CLOUDINARY_API_KEY;

  // 1. Upload images to Cloudinary
  const uploadPromises = masterFormData.photos.map(async (file) => {
    // Get a signature from the backend to authorize the upload
    const { data: signData } = await api.post('/cloudinary/sign');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('api_key', apiKey);
    formData.append('timestamp', signData.timestamp);
    formData.append('signature', signData.signature);
    formData.append('transformation', 'w_1920,q_auto,f_auto');
    // Use a standard axios instance for the external call to Cloudinary's API
    const response = await axios.post(`https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`, formData);
    console.log(response.data)
    return { url: response.data.secure_url, publicId: response.data.public_id };
  });

  const uploadedImages = await Promise.all(uploadPromises);

  // 2. Prepare the final payload for the backend
  const finalPayload = {
    title: masterFormData.basics.title,
    description: masterFormData.itinerary.description,
    locationRequest: {
      address: masterFormData.itinerary.location,
      city: 'Default City', // This should be updated to pull from the form
      postcode: 'Default Postcode',
    },
    durationInMinutes: parseInt(masterFormData.itinerary.duration, 10) * 60,
    categoryId: masterFormData.basics.category.id,
    sessionTypes: masterFormData.pricing.sessionTypes,
    groupPricePerPerson: masterFormData.pricing.groupPricePerPerson || null,
    privatePrice: masterFormData.pricing.privatePrice || null,
    images: uploadedImages,
    availableSlots: masterFormData.pricing.availabilitySlots,
    tags: masterFormData.basics.tags || [],
  };

  // 3. Post the final payload to the backend
  return api.post('/experiences', finalPayload);
};

/**
 * Fetches the logged-in host's experiences, filtered by status.
 * @param {string} status - The status to filter by (e.g., "PENDING", "APPROVED").
 * @returns {Promise} An Axios promise for the request.
 */
const getHostExperiencesByStatus = (status) => {
  return api.get('/experiences/host-experiences', {
    params: { status }
  });
};

/**
 * Fetches all experiences for public display.
 * @returns {Promise} An Axios promise for the request.
 */
const getAllExperiences = () => {
  return api.get('/experiences');
};

/**
 * Fetches a single experience by its ID.
 * @param {number} id - The ID of the experience.
 * @returns {Promise} An Axios promise for the request.
 */
const getExperienceById = (id) => {
  return api.get(`/experiences/${id}`);
};


const ExperienceService = {
  createExperience,
  getHostExperiencesByStatus,
  getAllExperiences,
  getExperienceById,
};

export default ExperienceService;
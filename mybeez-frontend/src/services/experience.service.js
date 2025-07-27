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


/**
 * Fetches a single experience's data for a host to edit.
 * @param {number} id - The ID of the experience to fetch.
 * @returns {Promise} An Axios promise for the request.
 */
const getExperienceForEdit = (id) => {
  return api.get(`/experiences/host/${id}`);
};

/**
 * Updates an existing experience with full image management:
 * - Deletes removed images from Cloudinary
 * - Uploads new images to Cloudinary
 * - Maintains image order
 */
const updateExperience = async (id, masterFormData) => {
  const cloudName = process.env.REACT_APP_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.REACT_APP_CLOUDINARY_API_KEY;

  console.log('=== PROCESSING IMAGES FOR UPDATE ===');

  // Step 1: Get the ORIGINAL images from when we loaded the experience
  // We need to fetch this to compare what was removed
  const originalResponse = await api.get(`/experiences/host/${id}`);
  const originalImages = originalResponse.data.images || [];

  console.log('Original images:', originalImages);
  console.log('Current photos:', masterFormData.photos);

  // Step 2: Identify what happened to images
  const currentImageUrls = masterFormData.photos
      .filter(item => !(item instanceof File))
      .map(item => typeof item === 'string' ? item : item.url);

  const originalImageUrls = originalImages.map(img => img.url);

  // Find images that were REMOVED (exist in original but not in current)
  const removedImages = originalImages.filter(
      originalImg => !currentImageUrls.includes(originalImg.url)
  );

  // Step 3: Delete removed images from Cloudinary
  if (removedImages.length > 0) {
    console.log(`Deleting ${removedImages.length} removed images from Cloudinary...`);

    for (const removedImg of removedImages) {
      if (removedImg.publicId) {
        try {
          // Get signature for deletion
          const { data: deleteSignData } = await api.post('/cloudinary/delete-sign', {
            publicId: removedImg.publicId
          });

          // Delete from Cloudinary
          const deleteFormData = new FormData();
          deleteFormData.append('public_id', removedImg.publicId);
          deleteFormData.append('api_key', apiKey);
          deleteFormData.append('timestamp', deleteSignData.timestamp);
          deleteFormData.append('signature', deleteSignData.signature);

          await axios.post(`https://api.cloudinary.com/v1_1/${cloudName}/image/destroy`, deleteFormData);
          console.log('Deleted from Cloudinary:', removedImg.publicId);

        } catch (error) {
          console.error('Failed to delete from Cloudinary:', removedImg.publicId, error);
          // Continue with other deletions even if one fails
        }
      }
    }
  }

  // Step 4: Process current images in order
  const processedImages = [];

  for (const item of masterFormData.photos) {
    if (item instanceof File) {
      // New file - upload to Cloudinary
      console.log('Uploading new file:', item.name);
      try {
        const { data: signData } = await api.post('/cloudinary/sign');

        const formData = new FormData();
        formData.append('file', item);
        formData.append('api_key', apiKey);
        formData.append('timestamp', signData.timestamp);
        formData.append('signature', signData.signature);
        formData.append('transformation', 'w_1920,q_auto,f_auto');

        const response = await axios.post(`https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`, formData);

        processedImages.push({
          url: response.data.secure_url,
          publicId: response.data.public_id
        });

        console.log('Upload successful:', item.name);

      } catch (error) {
        console.error('Failed to upload:', item.name, error);
        throw new Error(`Failed to upload ${item.name}`);
      }
    } else {
      // Existing image - keep as-is
      const existingImage = typeof item === 'string'
          ? { url: item, publicId: null }
          : { url: item.url, publicId: item.publicId || null };

      processedImages.push(existingImage);
    }
  }

  const payload = {
    title: masterFormData.basics.title,
    description: masterFormData.itinerary.description,
    locationRequest: {
      address: masterFormData.itinerary.location || "",
      city: null,
      postcode: null,
    },
    durationInMinutes: parseInt(masterFormData.itinerary.duration, 10) * 60,
    categoryId: masterFormData.basics.category.id,
    sessionTypes: masterFormData.pricing.sessionTypes,
    groupPricePerPerson: masterFormData.pricing.groupPricePerPerson || null,
    privatePrice: masterFormData.pricing.privatePrice || null,
    tags: masterFormData.basics.tags || [],
    images: processedImages, // Final image list in correct order
    availableSlots: masterFormData.pricing.availabilitySlots,
  };

  console.log('=== FRONTEND PAYLOAD DEBUG ===');
  console.log(`Deleted: ${removedImages.length} images`);
  console.log(`Final images: ${processedImages.length} total`);
  console.log('Final payload:', payload);

  return api.put(`/experiences/host/${id}`, payload);
};


const ExperienceService = {
  createExperience,
  getHostExperiencesByStatus,
  getAllExperiences,
  getExperienceById,
  getExperienceForEdit,
  updateExperience,
};

export default ExperienceService;
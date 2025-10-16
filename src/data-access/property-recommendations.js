/**
 * Data access helpers for property recommendations.
 */
const prisma = require('../db/prisma');

/**
 * List all property recommendations for a specific roadmap.
 *
 * @param {string} roadmapId - The roadmap identifier.
 * @returns {Promise<import('@prisma/client').PropertyRecommendation[]>}
 */
async function listPropertiesForRoadmap(roadmapId) {
  return prisma.propertyRecommendation.findMany({
    where: { roadmapId },
    orderBy: { createdAt: 'desc' },
  });
}

/**
 * Retrieve a property recommendation by its identifier.
 *
 * @param {string} id - The property recommendation identifier.
 * @returns {Promise<import('@prisma/client').PropertyRecommendation | null>}
 */
async function getPropertyById(id) {
  return prisma.propertyRecommendation.findUnique({
    where: { id },
  });
}

/**
 * Create a new property recommendation for a roadmap.
 *
 * @param {string} roadmapId - The roadmap identifier.
 * @param {import('@prisma/client').Prisma.PropertyRecommendationCreateWithoutRoadmapInput} data
 * @returns {Promise<import('@prisma/client').PropertyRecommendation>}
 */
async function createProperty(roadmapId, data) {
  return prisma.propertyRecommendation.create({
    data: {
      ...data,
      roadmap: {
        connect: { id: roadmapId },
      },
    },
  });
}

/**
 * Update a property recommendation.
 *
 * @param {string} id - The property recommendation identifier.
 * @param {import('@prisma/client').Prisma.PropertyRecommendationUpdateInput} data
 * @returns {Promise<import('@prisma/client').PropertyRecommendation>}
 */
async function updateProperty(id, data) {
  return prisma.propertyRecommendation.update({
    where: { id },
    data,
  });
}

/**
 * Delete a property recommendation.
 *
 * @param {string} id - The property recommendation identifier.
 * @returns {Promise<import('@prisma/client').PropertyRecommendation>}
 */
async function deleteProperty(id) {
  return prisma.propertyRecommendation.delete({
    where: { id },
  });
}

/**
 * Search property recommendations by city or state within a roadmap.
 *
 * @param {string} roadmapId - The roadmap identifier.
 * @param {string} searchTerm - The search term for city or state.
 * @returns {Promise<import('@prisma/client').PropertyRecommendation[]>}
 */
async function searchPropertiesByLocation(roadmapId, searchTerm) {
  return prisma.propertyRecommendation.findMany({
    where: {
      roadmapId,
      OR: [
        { city: { contains: searchTerm } },
        { state: { contains: searchTerm } },
      ],
    },
    orderBy: { createdAt: 'desc' },
  });
}

module.exports = {
  listPropertiesForRoadmap,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  searchPropertiesByLocation,
};

/**
 * Data access helpers for roadmaps.
 */
const prisma = require('../db/prisma');

/**
 * Retrieve a roadmap by its unique identifier, optionally including related data.
 *
 * @param {string} id - The roadmap identifier.
 * @param {object} options
 * @param {boolean} options.includeMilestones - Whether to include milestones.
 * @param {boolean} options.includeProperties - Whether to include property recommendations.
 * @returns {Promise<import('@prisma/client').Roadmap | null>}
 */
async function getRoadmapById(id, options = {}) {
  const { includeMilestones = false, includeProperties = false } = options;

  return prisma.roadmap.findUnique({
    where: { id },
    include: {
      userProfile: true,
      milestones: includeMilestones ? {
        orderBy: { sequence: 'asc' },
      } : false,
      propertyRecommendations: includeProperties,
    },
  });
}

/**
 * List all roadmaps for a specific user.
 *
 * @param {string} userProfileId - The user profile identifier.
 * @param {object} options
 * @param {boolean} options.includeMilestones - Whether to include milestones.
 * @param {boolean} options.includeProperties - Whether to include property recommendations.
 * @returns {Promise<import('@prisma/client').Roadmap[]>}
 */
async function getRoadmapsByUserId(userProfileId, options = {}) {
  const { includeMilestones = false, includeProperties = false } = options;

  return prisma.roadmap.findMany({
    where: { userProfileId },
    orderBy: { createdAt: 'desc' },
    include: {
      milestones: includeMilestones ? {
        orderBy: { sequence: 'asc' },
      } : false,
      propertyRecommendations: includeProperties,
    },
  });
}

/**
 * Create a new roadmap for a user.
 *
 * @param {import('@prisma/client').Prisma.RoadmapCreateInput} data
 * @returns {Promise<import('@prisma/client').Roadmap>}
 */
async function createRoadmap(data) {
  return prisma.roadmap.create({
    data,
  });
}

/**
 * Update an existing roadmap.
 *
 * @param {string} id - The roadmap identifier.
 * @param {import('@prisma/client').Prisma.RoadmapUpdateInput} data
 * @returns {Promise<import('@prisma/client').Roadmap>}
 */
async function updateRoadmap(id, data) {
  return prisma.roadmap.update({
    where: { id },
    data,
  });
}

/**
 * Delete a roadmap and cascade to related milestones and recommendations.
 *
 * @param {string} id - The roadmap identifier.
 * @returns {Promise<import('@prisma/client').Roadmap>}
 */
async function deleteRoadmap(id) {
  return prisma.roadmap.delete({
    where: { id },
  });
}

/**
 * List roadmaps filtered by status.
 *
 * @param {import('@prisma/client').RoadmapStatus} status
 * @returns {Promise<import('@prisma/client').Roadmap[]>}
 */
async function getRoadmapsByStatus(status) {
  return prisma.roadmap.findMany({
    where: { status },
    include: {
      userProfile: true,
    },
    orderBy: { updatedAt: 'desc' },
  });
}

module.exports = {
  getRoadmapById,
  getRoadmapsByUserId,
  createRoadmap,
  updateRoadmap,
  deleteRoadmap,
  getRoadmapsByStatus,
};

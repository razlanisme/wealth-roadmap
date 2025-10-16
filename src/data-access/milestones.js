/**
 * Data access helpers for roadmap milestones.
 */
const prisma = require('../db/prisma');

/**
 * List milestones for a specific roadmap ordered by sequence.
 *
 * @param {string} roadmapId - The roadmap identifier.
 * @returns {Promise<import('@prisma/client').RoadmapMilestone[]>}
 */
async function listMilestonesForRoadmap(roadmapId) {
  return prisma.roadmapMilestone.findMany({
    where: { roadmapId },
    orderBy: { sequence: 'asc' },
  });
}

/**
 * Create a new milestone for a roadmap.
 *
 * @param {string} roadmapId - The roadmap identifier.
 * @param {import('@prisma/client').Prisma.RoadmapMilestoneCreateWithoutRoadmapInput} data
 * @returns {Promise<import('@prisma/client').RoadmapMilestone>}
 */
async function createMilestone(roadmapId, data) {
  return prisma.roadmapMilestone.create({
    data: {
      ...data,
      roadmap: {
        connect: { id: roadmapId },
      },
    },
  });
}

/**
 * Update a milestone by its identifier.
 *
 * @param {string} id - The milestone identifier.
 * @param {import('@prisma/client').Prisma.RoadmapMilestoneUpdateInput} data
 * @returns {Promise<import('@prisma/client').RoadmapMilestone>}
 */
async function updateMilestone(id, data) {
  return prisma.roadmapMilestone.update({
    where: { id },
    data,
  });
}

/**
 * Delete a milestone by its identifier.
 *
 * @param {string} id - The milestone identifier.
 * @returns {Promise<import('@prisma/client').RoadmapMilestone>}
 */
async function deleteMilestone(id) {
  return prisma.roadmapMilestone.delete({
    where: { id },
  });
}

module.exports = {
  listMilestonesForRoadmap,
  createMilestone,
  updateMilestone,
  deleteMilestone,
};

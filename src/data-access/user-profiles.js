/**
 * Data access helpers for user profiles.
 */
const prisma = require('../db/prisma');

/**
 * Retrieve a user profile by its unique identifier.
 *
 * @param {string} id - The user profile identifier.
 * @returns {Promise<import('@prisma/client').UserProfile | null>} The matching profile or null.
 */
async function getUserProfileById(id) {
  return prisma.userProfile.findUnique({
    where: { id },
  });
}

/**
 * Retrieve a user profile by email address.
 *
 * @param {string} email - The email to search for.
 * @returns {Promise<import('@prisma/client').UserProfile & { roadmaps: import('@prisma/client').Roadmap[] } | null>}
 */
async function getUserProfileByEmail(email) {
  return prisma.userProfile.findUnique({
    where: { email },
    include: {
      roadmaps: true,
    },
  });
}

/**
 * Create a new user profile.
 *
 * @param {import('@prisma/client').Prisma.UserProfileCreateInput} data
 * @returns {Promise<import('@prisma/client').UserProfile>}
 */
async function createUserProfile(data) {
  return prisma.userProfile.create({
    data,
  });
}

/**
 * Update an existing user profile.
 *
 * @param {string} id - The profile identifier.
 * @param {import('@prisma/client').Prisma.UserProfileUpdateInput} data
 * @returns {Promise<import('@prisma/client').UserProfile>}
 */
async function updateUserProfile(id, data) {
  return prisma.userProfile.update({
    where: { id },
    data,
  });
}

/**
 * List all user profiles ordered by creation date.
 *
 * @returns {Promise<import('@prisma/client').UserProfile[]>}
 */
async function listUserProfiles() {
  return prisma.userProfile.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });
}

module.exports = {
  getUserProfileById,
  getUserProfileByEmail,
  createUserProfile,
  updateUserProfile,
  listUserProfiles,
};

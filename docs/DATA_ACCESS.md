# Data Access Helpers

The project exposes data access helpers in `src/data-access` to provide a convenient API on top of Prisma. Use these functions instead of calling the Prisma client directly to maintain consistent patterns and encapsulate query logic.

To use the helpers:

```javascript
const dataAccess = require('../src/data-access');
```

You can also require individual modules:

```javascript
const { getRoadmapById } = require('../src/data-access/roadmaps');
```

## Available Helpers

### User Profiles (`src/data-access/user-profiles.js`)

- `getUserProfileById(id)` – Retrieve a user profile by its identifier.
- `getUserProfileByEmail(email)` – Retrieve a user profile by its email (includes roadmaps).
- `createUserProfile(data)` – Create a new user profile.
- `updateUserProfile(id, data)` – Update an existing user profile.
- `listUserProfiles()` – List all user profiles ordered by creation date.

### Roadmaps (`src/data-access/roadmaps.js`)

- `getRoadmapById(id, options)` – Retrieve a roadmap with optional inclusion of milestones and property recommendations.
- `getRoadmapsByUserId(userProfileId, options)` – List roadmaps for a user profile.
- `createRoadmap(data)` – Create a new roadmap.
- `updateRoadmap(id, data)` – Update an existing roadmap.
- `deleteRoadmap(id)` – Delete a roadmap (cascades to milestones and properties).
- `getRoadmapsByStatus(status)` – Filter roadmaps by status.

### Milestones (`src/data-access/milestones.js`)

- `listMilestonesForRoadmap(roadmapId)` – List milestones ordered by sequence for a roadmap.
- `createMilestone(roadmapId, data)` – Create a milestone for a roadmap.
- `updateMilestone(id, data)` – Update a milestone.
- `deleteMilestone(id)` – Remove a milestone.

### Property Recommendations (`src/data-access/property-recommendations.js`)

- `listPropertiesForRoadmap(roadmapId)` – List recommendations for a roadmap.
- `getPropertyById(id)` – Retrieve a recommendation by identifier.
- `createProperty(roadmapId, data)` – Create a new recommendation for a roadmap.
- `updateProperty(id, data)` – Update an existing recommendation.
- `deleteProperty(id)` – Remove a recommendation.
- `searchPropertiesByLocation(roadmapId, searchTerm)` – Search by city or state within a roadmap.

## Example Usage

```javascript
const {
  getUserProfileByEmail,
  createRoadmap,
  listMilestonesForRoadmap,
  listPropertiesForRoadmap,
} = require('../src/data-access');

async function buildReport(email) {
  const user = await getUserProfileByEmail(email);
  if (!user) {
    throw new Error('User not found');
  }

  const [roadmap] = user.roadmaps;
  if (!roadmap) {
    return { user, milestones: [], properties: [] };
  }

  const [milestones, properties] = await Promise.all([
    listMilestonesForRoadmap(roadmap.id),
    listPropertiesForRoadmap(roadmap.id),
  ]);

  return { user, roadmap, milestones, properties };
}
```

## Custom Queries

If you need to create a new query, add it to the appropriate file with documentation and export it via `src/data-access/index.js` to keep the API consistent. Avoid duplicating complex query logic in multiple places.

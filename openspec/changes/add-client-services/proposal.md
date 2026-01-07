# Change: Add API Service and useApi Hook

## Why
Create the API service layer with a conflict zone for participants to add their API methods, and a reusable hook for data fetching with loading/error states.

## What Changes
- Create `client/src/services/api.js` with base fetch function and example method (CONFLICT ZONE #2)
- Create `client/src/hooks/useApi.js` with loading, error, and data state management

## Impact
- Affected specs: client-services (new capability)
- Affected code: `client/src/services/` and `client/src/hooks/`

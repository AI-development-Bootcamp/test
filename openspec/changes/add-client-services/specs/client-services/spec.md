## ADDED Requirements

### Requirement: API Service Base
The api.js SHALL provide a base fetch function and exported api object for all API calls.

#### Scenario: Fetch API helper handles success
- **WHEN** fetchApi is called with valid endpoint
- **THEN** response JSON is returned

#### Scenario: Fetch API helper handles errors
- **WHEN** fetchApi receives non-ok response
- **THEN** Error is thrown with status code

### Requirement: Get Current User API Method
The api object SHALL have a getMe method as an example.

#### Scenario: getMe calls correct endpoint
- **WHEN** api.getMe() is called
- **THEN** GET request is made to /api/me

### Requirement: API Service Conflict Zone
The api.js SHALL have a clearly marked section for participants to add new methods.

#### Scenario: Conflict zone comment exists
- **WHEN** api.js is opened
- **THEN** a prominent comment block with "ADD YOUR API METHOD HERE" and examples is visible

### Requirement: useApi Hook
The useApi hook SHALL manage async data fetching with loading and error states.

#### Scenario: Loading state during fetch
- **WHEN** useApi is called with an API function
- **THEN** loading is true while fetch is in progress

#### Scenario: Data state after success
- **WHEN** API call succeeds
- **THEN** data contains response and loading is false

#### Scenario: Error state after failure
- **WHEN** API call fails
- **THEN** error contains message and loading is false

#### Scenario: Cleanup on unmount
- **WHEN** component unmounts during fetch
- **THEN** state updates are prevented (no memory leak)

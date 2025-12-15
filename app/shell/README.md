# Shell Micro Frontend (MFE)
The Shell MFE serves as the Host Container for the entire application suite, leveraging Module Federation to dynamically load and manage other micro frontends (MFEs)

# Technical Implementation Details
# 1. Module Federation & Lazy Loading
All remote micro frontends are integrated using Webpack Module Federation and are lazy-loaded.
    # Lazy Loading: MFEs are loaded on-demand when the user first attempts to navigate to their routes. This significantly improves the initial load time of the Shell application by avoiding unnecessary downloads of code that the user may never access.
    # Hosted MFEs: The Shell is configured to import and render the following remote applications:
      Login MFE: Handles authentication (login/register).
      Product MFE: Contains features related to product data or inventory.
      Dashboard MFE: Contains the main application overview/summary.

# 2. Authentication State Management
The Shell maintains the primary authentication status using a local state variable:
State Variable: isValidUser (boolean)
This state is initialized to false.

It is updated to true by the Login MFE upon a successful login or registration event (typically via a function prop passed down to the Login MFE).

# 3. Route Protection Strategy
The Shell uses the isValidUser state to implement a robust route protection mechanism, ensuring only authenticated users can access core features.
When a user attempts to navigate to a protected route (/dashboard or /product):
If isValidUser is true, the lazy-loaded MFE component is rendered.
If isValidUser is false, the user is programmatically redirected (using react-router-dom's <Navigate> component or useNavigate hook) to the /login route.

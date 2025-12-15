# Login Micro Frontend (MFE)
The Login Micro Frontend is a dedicated component responsible for all user authentication and registration within the application suite. It provides a secure and separate environment for managing user identity before granting access to the main shell application and other micro frontends.

# Technical Implementation Details
# 1. Form Handling Strategy
The MFE uses different form management strategies tailored to the complexity of each page to optimize performance and scalability.

--------------------------------------------------------------------------------------------------------------------
Page        | Statergy                                  | Rationale                                     
---------------------------------------------------------------------------------------------------------------------
Login       | Uncontrolled Components (useRef)          | The login screen typically requires only two fields
                                                            (Username/Password). Using useRef provides a performant approach by reading the DOM value directly on submission, avoiding state updates and re-renders on every keystroke.

Register    | React Hook Form (RHF)                     | The registration screen involves many fields
                                                            (name, email, password, confirmation, etc.). RHF scales better by using its internal control mechanisms, abstracting state management, and providing a clean API for handling a large number of inputs without the boilerplate of managing dozens of individual useRef calls.
----------------------------------------------------------------------------------------------------------------------

# 2.Validation
Yup Schema Validation: The Registration Form utilizes Yup for schema-based validation.

# 3.State Synchronization (Module Federation)
Host State Update: Upon successful authentication (login or registration), the Login MFE executes a function (that is passed down as a prop from the Shell host) to update the host application's state. This typically involves setting a flag like isValidUser in the Shell, which then triggers the Shell to update the navigation and grant access to protected Routes.
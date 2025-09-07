---- LEARNING NOTE

Q: the xpath using data-qa to defined xpath. We don't want to use page.locator

Solved: adjust testIdAttribute: 'data-qa' in playwright.config.ts 
  

  ---Data management 
Template pattern apply for UserData
  1. Test Level Organization:

Use Builder Pattern for flexible data creation
Use Factory Pattern for complex objects and predefined scenarios
Keep test data generation close to where it's used
Use data-driven testing for multiple scenarios

2. Page Object Level:

Accept data objects as parameters in page methods
Provide convenience methods for common data scenarios
Don't generate data inside page objects - accept it from tests

3. Reusability Strategies:

Builders for customizable, chainable data creation
Factories for common data scenarios
Helpers for utility functions and common patterns
Constants for static values and configuration

4. Data Isolation:

Use unique identifiers to avoid test data conflicts
Clean up test data when possible
Use environment-specific prefixes
Consider using seeds for reproducible tests when debugging

5. Maintenance Tips:

Keep data builders simple and focused
Use TypeScript interfaces for type safety
Organize by domain/feature areas
Document complex data relationships
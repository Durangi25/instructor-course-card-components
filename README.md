# Instructor Profile & Course Card Components

## Project Overview

This project was developed as a technical assignment for the Software Engineering Intern (Full-Stack & UI/UX Design) position at Pied Piper Innovation (Pvt) Ltd.

The objective is to develop two reusable, responsive, and interactive frontend components based on the provided reference designs.

## Technologies Used

- Next.js
- React.js
- TypeScript
- Tailwind CSS
- Lucide React
- Git and GitHub

## Features

### Instructor Profile Card

- Instructor profile and banner images
- Instructor name and professional title
- Enrollment count, follower count, and rating
- Skills and expertise categories
- Interactive Follow and Unfollow button

### Course Card

- Course thumbnail and category label
- Interactive Bookmark button
- Instructor information
- Course title and language
- Course rating, enrollment count, and difficulty level
- Skills and category tags
- Current and original pricing

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### Running the Application

1. Clone the GitHub repository.
2. Open the project directory.
3. Install the required dependencies using `npm install`.
4. Start the development server using `npm run dev`.
5. Open http://localhost:3000 in your browser.

### Production Build

Run `npm run build` to create an optimized production build.

Run `npm run start` to start the production server after a successful build.

## Project Structure

- `app/` – Main application page, layout, and global styles.
- `components/` – Reusable frontend components.
- `data/` – Structured mock instructor and course data.
- `types/` – TypeScript interfaces.
- `public/images/` – Local image assets.
- `screenshots/` – Screenshots of the completed implementation.

## Architectural Decisions

### Reusable Components

The InstructorCard and CourseCard are implemented as independent React components. Both components receive their data through props. The shared TagList component reduces duplicate code.

### Separation of Concerns

UI components, mock data, and TypeScript interfaces are maintained in separate files. This makes the project easier to understand, update, and maintain.

### Type Safety

TypeScript interfaces define the structure of instructor and course data and help identify type-related errors during development.

### State Management

React's useState hook manages Follow and Bookmark interactions. Local state is used because these interactions do not require a complex global state management system.

### Responsive Design

Tailwind CSS responsive breakpoints, flexible layouts, and maximum card widths are used to adapt the interface to different screen sizes.

### Image Handling

Images are stored locally in the public directory and displayed using the Next.js Image component.

### Accessibility

Interactive controls use semantic button elements, ARIA attributes, and visible keyboard focus indicators.

## Code Quality

The following commands are used for code validation:

- `npx eslint .`
- `npx tsc --noEmit`
- `npm run build`

## Screenshots

### Desktop View

![Desktop View](screenshots/desktop.png)

### Mobile Instructor Card

![Mobile Instructor Card](screenshots/mobile-instructor.png)

### Mobile Course Card

![Mobile Course Card](screenshots/mobile-course.png)

### Following State

![Following State](screenshots/following.png)

### Bookmarked State

![Bookmarked State](screenshots/bookmarked.png)

## Limitations

The application uses static mock data without a backend or database. Follow and Bookmark states reset when the page is refreshed.

## Future Improvements

- Backend API integration
- Persistent Follow and Bookmark states
- Dynamic course and instructor information
- Automated component testing

## Image Credits

Add the original image source links and applicable licenses here.

## Developer

Durangi Madhukalpani

Software Engineering Internship Technical Assignment

December 2026
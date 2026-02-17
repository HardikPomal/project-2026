# Coding E-Learning Platform - Marketing Site

This is the standalone marketing website for the Coding E-Learning Platform.
It currently consists of a minimal Home Page with a Login button redirecting to the main application.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (v4)
- **Linting:** ESLint

## Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)

### Installation

1.  Clone the repository:

    ```bash
    git clone <repository-url>
    cd project-2026
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

### Running the Development Server

To start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Building for Production

To create a production build:

```bash
npm run build
npm start
```

## Project Structure

- `app/layout.tsx`: Root layout with global styles and font configuration.
- `app/page.tsx`: Home page component.
- `components/ui/Button.tsx`: Reusable Button component.
- `app/globals.css`: Global CSS styles and Tailwind configuration.

## Customization

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

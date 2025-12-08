# **App Name**: Fracture Vision

## Core Features:

- X-ray Image Upload: Allows users to upload X-ray images via a simple file input.
- Fracture Detection AI: Analyzes the uploaded X-ray image using a pre-trained model to detect potential fractures. The model acts as a tool for initial assessment.
- Prediction Results Display: Presents the AI's prediction (Fractured, Not Fractured, Possibly Fractured) along with a confidence score and a brief explanation.
- API Health Check: Provides a /health endpoint for monitoring the backend API's availability.
- REST API Endpoint: Exposes a /predict endpoint that accepts X-ray images and returns fracture predictions in JSON format.

## Style Guidelines:

- Primary color: Soft blue (#A0BFE0) to evoke a sense of trust and medical professionalism.
- Background color: Very light blue (#F0F5FA), almost white, to provide a clean, clinical feel.
- Accent color: Muted purple (#B4A0E0) for subtle highlights and calls to action.
- Body and headline font: 'Inter', a sans-serif font, for a clean and modern look suitable for both headlines and body text.
- Use simple, clear icons to represent loading states and result indicators.
- A clean, responsive layout with a prominent file upload section and clearly delineated result area.
- Subtle animations to indicate processing and result delivery to enhance user experience.
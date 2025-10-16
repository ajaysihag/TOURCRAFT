# TourCraft - AI Travel Itinerary Generator

A modern React web application that generates personalized travel itineraries based on user preferences and requirements. Built for the Vigovia internship technical task.

## Features

- **Multi-step Form**: Intuitive 4-step form to collect travel preferences
- **Dynamic Itinerary Generation**: AI-powered itinerary creation based on user inputs
- **PDF Export**: Generate and download professional PDF itineraries
- **Responsive Design**: Beautiful, modern UI built with Tailwind CSS
- **Real-time Validation**: Form validation and user feedback

## Technology Stack

- **React 19** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **react-to-pdf** - PDF generation from React components
- **HTML2Canvas** - Canvas rendering for PDF conversion

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd TourCraft
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Application header
│   ├── TravelForm.jsx      # Multi-step form component
│   └── ItineraryDisplay.jsx # Itinerary display and PDF generation
├── App.jsx                 # Main application component
├── main.jsx               # Application entry point
└── index.css              # Global styles and Tailwind imports
```

## Usage

1. **Fill out the Form**: Complete the 4-step form with your travel details:
   - Personal Information
   - Travel Details (destination, dates, budget)
   - Travel Preferences (interests, accommodation, transportation)
   - Special Requirements (dietary, accessibility, special requests)

2. **Generate Itinerary**: Click "Get Itinerary" to create your personalized travel plan

3. **Download PDF**: Use the "Download PDF" button to save your itinerary as a PDF

## Form Fields

### Personal Information
- Full Name (required)
- Email Address (required)
- Phone Number (optional)

### Travel Details
- Destination (required)
- Departure Date (required)
- Return Date (required)
- Number of Travelers (required)
- Budget Range (optional)

### Travel Preferences
- Interests (multiple selection): Adventure, Culture, Food & Dining, Nature, History, Art & Museums, Nightlife, Shopping, Beaches, Mountains
- Preferred Accommodation: Hotel, Hostel, Airbnb, Resort, Guesthouse, Camping
- Preferred Transportation: Flight, Train, Bus, Car Rental, Public Transport, Walking

### Special Requirements
- Dietary Requirements
- Accessibility Needs
- Special Requests

## PDF Features

The generated PDF includes:
- Professional header with trip details
- Trip overview with duration, budget, and interests
- Day-by-day itinerary with activities
- Travel tips and recommendations
- Special requirements and notes
- Branded footer

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Customization

The application is highly customizable:

- **Styling**: Modify Tailwind classes in components
- **Form Fields**: Add/remove fields in `TravelForm.jsx`
- **Itinerary Logic**: Customize itinerary generation in `ItineraryDisplay.jsx`
- **PDF Layout**: Adjust PDF styling and layout

## Deployment

The application can be deployed to any static hosting service:

- **Vercel**: Connect your GitHub repository
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Use GitHub Actions for automatic deployment

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for the Vigovia internship technical task.

## Contact

For questions or support, please contact the development team.

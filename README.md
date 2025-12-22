# No Repeat Magic - Bingo Card Generator & Raffle Draw

A web application for generating printable bingo cards and conducting raffle draws with animated ball displays.

**Live Demo**: [https://no-repeat-magic.lovable.app](https://no-repeat-magic.lovable.app)

## Features

### 🎱 Bingo Card Generator
- Generate multiple bingo cards (1-50 at a time)
- Classic 5x5 grid with B-I-N-G-O columns
- FREE space in the center
- Download cards as PDF for printing
- 6 cards per page, professionally formatted

### 🎰 Raffle Draw
- Random number generation (1-75)
- No repeat functionality - numbers won't be drawn twice
- Animated ball display with color-coded numbers
- Draw history tracking
- Reset option to start fresh

### 🎨 Visual Features
- Color-coded balls by column (B, I, N, G, O)
- Smooth ball animations on number reveal
- Responsive design for all devices
- Clean, modern interface

## Tech Stack

- **React** - UI Framework
- **TypeScript** - Type Safety
- **Vite** - Build Tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI Components
- **jsPDF** - PDF Generation

## Getting Started

### Prerequisites
- Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

### Installation

```sh
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to the project directory
cd <YOUR_PROJECT_NAME>

# Install dependencies
npm install

# Start the development server
npm run dev
```

## Usage

1. **Bingo Cards**: Select the number of cards you want to generate, then click "Generate Cards". Use "Download PDF" to save for printing.

2. **Raffle Draw**: Click "Draw Number" to randomly select a number. The animated ball will display the result. View your draw history below.

## Deployment

This project is deployed on [Lovable](https://lovable.dev). Simply open the Lovable project and click on Share → Publish.

## License

MIT License

---

Built with ❤️ using [Lovable](https://lovable.dev)

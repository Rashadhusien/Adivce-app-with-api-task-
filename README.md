# Advice Generator App

A React-based web application that generates random advice using the [Advice Slip API](https://api.adviceslip.com/). Built as a solution to the [Frontend Mentor Challenge](https://www.frontendmentor.io/challenges/advice-generator-app-QdUG-13db).

![Advice Generator Screenshot](/assets/desktop-design.jpg)

## Features

- Generate random advice with a single click
- Responsive design that works on mobile and desktop
- Clean and modern UI with smooth animations
- Copy advice to clipboard
- Loading state while fetching new advice

## Live Demo

Check out the live demo [here](https://adivcea.netlify.app/)

## Built With

- [React](https://reactjs.org/) - JavaScript library for building user interfaces
- [Vite](https://vitejs.dev/) - Next Generation Frontend Tooling
- [Advice Slip API](https://api.adviceslip.com/) - Free JSON API for random advice
- [CSS3](https://developer.mozilla.org/en-US/docs/Web/CSS) - For styling

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository

   ```bash
   git clone https://github.com/Rashadhusien/advice-generator-react.git
   ```

2. Navigate to the project directory

   ```bash
   cd advice-generator-react
   ```

3. Install dependencies
   ```bash
   npm install
   # or
   yarn install
   ```

### Running the App

1. Start the development server

   ```bash
   npm run dev
   # or
   yarn dev
   ```

2. Open [http://localhost:5173](http://localhost:5173) in your browser to see the app

### Building for Production

```bash
npm run build
# or
yarn build
```

This will create a `dist` folder with the production build.

## Usage

1. Click the dice button to fetch a new random piece of advice
2. The advice ID and text will update automatically
3. Click the copy button to copy the advice to your clipboard

## Project Structure

```
src/
  ├── App.jsx           # Main application component
  ├── App.css          # Main styles
  ├── main.jsx         # Application entry point
  └── assets/          # Static assets
```

## Customization

You can customize the app by modifying the following:

- Colors: Update the CSS variables in `App.css`
- Styling: Modify the styles in `App.css`
- API: Change the API endpoint in `App.jsx` if needed

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- [Frontend Mentor](https://www.frontendmentor.io/) for the challenge
- [Advice Slip API](https://api.adviceslip.com/) for the free advice API

## Author

[Rashad Hussein](https://github.com/Rashadhusien)

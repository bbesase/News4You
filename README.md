# News4You

A modern React application for browsing top news headlines using the News API.

## Features

- 📰 Real-time news headlines from News API
- 🎨 Beautiful UI built with Tailwind CSS
- ⚡ Fast development with Vite
- 🔍 Search functionality across news sources
- 📱 Fully responsive design
- 🔒 Code quality with ESLint & Prettier
- 🐕 Git hooks with Husky
- 🚀 Automated CI/CD with GitHub Actions

## Prerequisites

- Node.js 18+ and npm
- Free API key from [News API](https://newsapi.org/)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd News4You
```

2. Install dependencies:
```bash
npm install
```

3. Set up Husky hooks:
```bash
npm run prepare
```

4. Create `.env.local` and add your News API key:
```bash
cp .env.example .env.local
# Edit .env.local and add your News API key
VITE_NEWS_API_KEY=your_api_key_here
```

Get your free API key from: https://newsapi.org/

## Development

Start the development server:
```bash
npm run dev
```

The application will automatically open in your browser at `http://localhost:3000`.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run prepare` - Install Husky hooks

## Project Structure

```
News4You/
├── src/
│   ├── App.jsx              # Main App component
│   ├── main.jsx             # React entry point
│   ├── index.css            # Global styles with Tailwind
│   └── services/
│       └── newsApi.js       # News API service
├── index.html               # HTML entry point
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS config
├── .eslintrc.json           # ESLint rules
├── .prettierrc.json         # Prettier rules
├── .husky/                  # Git hooks
├── .github/workflows/       # GitHub Actions
└── package.json             # Dependencies & scripts
```

## Configuration Files

- **vite.config.js** - Vite bundler configuration
- **tailwind.config.js** - Tailwind CSS customization
- **postcss.config.js** - PostCSS plugins
- **.eslintrc.json** - Code linting rules
- **.prettierrc.json** - Code formatting rules
- **.env.local** - Environment variables (API keys)

## Husky & Pre-commit Hooks

This project uses Husky to run linting and formatting before each commit:

- Pre-commit hook: Runs ESLint and Prettier
- Lint-staged: Only lints files being committed

## GitHub Actions CI/CD

Automated CI pipeline runs on:
- Push to `main` and `develop` branches
- Pull requests to `main` and `develop` branches

Workflow includes:
- Dependency installation
- Linting checks
- Build verification
- Code formatting validation
- Artifact upload

## API Documentation

### getTopHeadlines(options)

Fetch top headlines by country.

```javascript
import { getTopHeadlines } from './services/newsApi';

const response = await getTopHeadlines({
  country: 'us',      // Default: 'us'
  pageSize: 20,       // Default: 20
});
```

### searchNews(query, options)

Search across all news sources.

```javascript
import { searchNews } from './services/newsApi';

const response = await searchNews('technology', {
  pageSize: 20,
  sortBy: 'publishedAt',
});
```

## Development Tips

1. **Hot Module Replacement (HMR)** - Changes are instantly reflected without full refresh
2. **Tailwind JIT** - Tailwind classes are compiled on-demand for faster builds
3. **Environment Variables** - Add new variables to `.env.local` with `VITE_` prefix
4. **ESLint** - Fix issues automatically with `npm run lint:fix`

## News API Limits

The free News API plan includes:
- 100 requests per day
- 1 month of data through the everything endpoint

For production use, consider upgrading to a paid plan.

## Troubleshooting

**Issue: "VITE_NEWS_API_KEY is not defined"**
- Make sure `.env.local` exists and contains your API key
- The key must start with `VITE_` to be accessible in the browser

**Issue: No articles displayed**
- Check the browser console for API errors
- Verify your API key is valid
- Check daily request quota hasn't been exceeded

## Contributing

1. Create a feature branch: `git checkout -b feature/my-feature`
2. Commit changes: `git commit -m "Add my feature"`
3. Push to branch: `git push origin feature/my-feature`
4. Open a Pull Request

## License

MIT

## Support

For issues and questions, please open an issue in the repository.

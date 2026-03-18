# CI/CD Pipeline

This project uses **GitHub Actions** to automate testing, linting, and building on every push and pull request.

## Workflow Overview

The CI/CD pipeline is defined in `.github/workflows/ci.yml` and runs on:
- ✅ **Push** to `main` or `develop` branches
- ✅ **Pull requests** to `main` or `develop` branches

## Jobs

### 1. Build and Test Job
Runs on **Node.js 18.x and 20.x** (matrix strategy for compatibility)

**Steps:**
1. **Checkout code** - Pulls the latest code from the branch
2. **Setup Node.js** - Installs specified Node version with npm cache
3. **Install dependencies** - Runs `npm install`
4. **Lint** - Checks code style with `npm run lint`
5. **Run unit tests** - Executes all tests with `npm test -- --run`
6. **Build** - Creates production build with `npm run build`
7. **Upload artifacts** - Stores build output for each Node version

### 2. Code Quality Job
Runs on **Node.js 18** (latest stable)

**Steps:**
1. **Checkout code** - Pulls the latest code
2. **Setup Node.js** - Installs Node 18 with npm cache
3. **Install dependencies** - Runs `npm install`
4. **Check formatting** - Validates code format with Prettier
5. **Run unit tests** - Executes all tests with `npm test -- --run`

## Test Execution

Tests are run with the `--run` flag which:
- ✅ Runs all tests once (no watch mode)
- ✅ Exits with appropriate status code (0 = pass, 1 = fail)
- ✅ Perfect for CI/CD automation
- ✅ Reports all passing/failing tests

## Status Checks

In your GitHub repository:

1. Pull requests show a status check for each job
2. All jobs must pass before merging (if branch protection is enabled)
3. Build artifacts are uploaded and available for download

## Viewing Results

### In GitHub UI
1. Go to **Actions** tab in your repository
2. Click on the workflow run
3. Expand each job to see detailed logs
4. Download artifacts from the summary page

### In Terminal (Local)
- Before pushing, verify tests pass locally: `npm test -- --run`
- Before pushing, check lint: `npm run lint`
- Before pushing, verify build: `npm run build`

## Test File Requirements

For tests to run successfully in CI:

✅ Test files follow the pattern: `*.test.jsx` or `*.test.js`
✅ Tests are in the `src/` directory
✅ All dependencies are in `package.json` (dev or regular)
✅ Test environment is configured (`vitest.config.js`)

## Extending the Pipeline

### Add Code Coverage

To generate and report coverage:

```yaml
- name: Run unit tests with coverage
  run: npm test:coverage -- --run
```

### Add Backend Tests

If you have backend tests, add to the pipeline:

```yaml
- name: Test backend
  run: cd backend && npm test -- --run
```

### Add E2E Tests

For end-to-end testing after build:

```yaml
- name: Run E2E tests
  run: npm run test:e2e
```

### Add Deployment

After successful tests and build:

```yaml
- name: Deploy to production
  if: github.ref == 'refs/heads/main'
  run: |
    # Your deployment script here
```

## Troubleshooting

### Tests fail in CI but pass locally

Common causes:
- Different Node version (check CI vs local)
- Environment variables not set in CI
- File path issues (use forward slashes `/`)
- Missing test dependencies (check `package.json`)

**Solution:** Run with CI environment locally:
```bash
NODE_ENV=production npm test -- --run
```

### Build fails in CI

Check:
- All imports are correct (imports are case-sensitive on Linux)
- All dependencies are installed (`npm install`)
- No hardcoded paths (use relative paths)

### Artifacts not uploading

Verify:
- Build output exists in `dist/` directory
- Path in workflow is correct
- Disk space available in runner

## Best Practices

1. ✅ **Run local checks before pushing**
   ```bash
   npm run lint
   npm test -- --run
   npm run build
   ```

2. ✅ **Add meaningful commit messages** for easy CI debugging

3. ✅ **Use feature branches** and create PRs for CI feedback

4. ✅ **Monitor Actions tab** regularly to catch issues early

5. ✅ **Keep dependencies updated** but test thoroughly first

## Performance Tips

- CI jobs run in parallel when possible
- Node 18.x tests complete faster than full matrix
- NPM caching speeds up dependency installation
- Lint and format checks run early to fail fast

## Security Notes

- Do not commit `.env` files with secrets
- Use GitHub Secrets for sensitive data
- Artifacts are uploaded securely
- All logs are available only to authorized users

## References

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Node.js Setup Action](https://github.com/actions/setup-node)
- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library Docs](https://testing-library.com/react)

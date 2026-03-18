# Google OAuth Setup Guide

## Step-by-Step Google Cloud Console Setup

### 1. Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click on the project dropdown at the top
3. Click "New Project"
4. Enter project name: `News4You` (or your preference)
5. Click "Create"
6. Wait for the project to be created (this may take a minute)

### 2. Enable Google+ API

1. In the search bar at the top, search for "Google+ API"
2. Click on "Google+ API" in the results
3. Click "Enable"
4. Wait for it to enable

### 3. Create OAuth 2.0 Credentials

1. In the left sidebar, click "Credentials"
2. Click "Create Credentials" button at the top
3. Select "OAuth client ID"
4. You'll be asked to "Configure OAuth consent screen" first
5. Click "Create OAuth 2.0 Client ID"

### 4. Configure OAuth Consent Screen

1. Select "External" for User Type
2. Click "Create"
3. Fill in the form:
   - **App name**: News4You
   - **User support email**: Your email
   - **Developer contact**: Your email
4. Click "Save and Continue"
5. Skip "Scopes" section (defaults are fine)
6. Click "Save and Continue"
7. Skip "Test users" section
8. Click "Save and Continue"
9. Review and click "Back to Dashboard"

### 5. Create OAuth 2.0 Client ID

1. Go back to "Credentials" in the left sidebar
2. Click "Create Credentials" → "OAuth client ID"
3. Select **Application type: Web application**
4. Enter a Name: `News4You Web Client`

### 6. Configure Authorized Origins and URIs

In the "Authorized JavaScript origins" section:
```
http://localhost:5173
```

In the "Authorized redirect URIs" section:
```
http://localhost:5173
```

**For production, you'll also add:**
- `https://yourdomain.com`

7. Click "Create"

### 7. Copy Your Client ID

1. A popup will show your Client ID and Client Secret
2. **Copy the Client ID** (you'll need this!)
3. Click "OK"
4. You can see your credentials anytime by clicking on the "Web application" entry

## Configuration in News4You

### Frontend Setup

1. Open `/.env.local` (create if doesn't exist)
2. Add:
   ```
   VITE_GOOGLE_CLIENT_ID=paste_your_client_id_here
   VITE_API_URL=http://localhost:5000/api
   VITE_NEWS_API_KEY=your_news_api_key
   ```

### Backend Setup

1. Open `/backend/.env` (create if doesn't exist)
2. Add:
   ```
   GOOGLE_CLIENT_ID=paste_your_client_id_here
   JWT_SECRET=create_a_random_secret_key
   MONGODB_URI=mongodb://localhost:27017/news4you
   PORT=5000
   FRONTEND_URL=http://localhost:5173
   ```

## Testing Google OAuth

1. Start your backend and frontend
2. Go to `http://localhost:5173`
3. Click "Sign up" or "Sign in"
4. Look for the Google button
5. Click it - Google login dialog should appear

## Troubleshooting

### "Popup was blocked" or button not showing

**Possible causes:**
- Google Client ID not set in `.env.local`
- Browser is blocking popups
- Client ID is invalid

**Solution:**
1. Check `.env.local` has correct Client ID
2. Disallow popup blocking for `localhost:5173`
3. Check browser console for error messages

### "OAuth consent screen not configured"

**Solution:**
1. Go to Google Cloud Console
2. Click on "Credentials" → "OAuth 2.0 Client IDs"
3. Check the configuration
4. Make sure external user type is selected

### Getting CORS errors

**Possible causes:**
- `FRONTEND_URL` in backend `.env` is wrong
- Backend server not running

**Solution:**
1. Verify backend is running on port 5000
2. Check `FRONTEND_URL` is exactly: `http://localhost:5173`
3. Restart backend server

### "Invalid Client ID" error

**Possible causes:**
- Copy/paste error in Client ID
- Using development Client ID in production

**Solution:**
1. Copy Client ID again from Google Console
2. Make sure no extra spaces
3. Double-check it matches between frontend and backend

## Production Deployment

When deploying to production:

1. **Create new OAuth credentials** for your production domain
2. Update authorized origins:
   ```
   https://yourdomain.com
   https://www.yourdomain.com
   ```
3. Update authorized redirect URIs:
   ```
   https://yourdomain.com
   https://www.yourdomain.com
   ```
4. Set environment variables on your hosting platform:
   - Frontend: `VITE_GOOGLE_CLIENT_ID` and `VITE_API_URL`
   - Backend: `GOOGLE_CLIENT_ID` and `FRONTEND_URL`

## Testing with Multiple Accounts

1. Use incognito/private window to test with different Google accounts
2. Or sign out of Google in another browser tab first
3. This lets you test the flow with different users

## Need Help?

Check the browser console (F12) for detailed error messages from Google OAuth library.

Common errors:
- `popup_closed_by_user` - User closed the popup
- `access_denied` - User denied permissions
- `invalid_client` - Client ID misconfiguration

## Useful Resources

- [Google OAuth Documentation](https://developers.google.com/identity/protocols/oauth2)
- [Google Sign-In Button Docs](https://developers.google.com/identity/protocols/oauth2/web/sign-in)
- [React Google OAuth Library](https://www.npmjs.com/package/@react-oauth/google)

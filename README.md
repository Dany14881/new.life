# Life Score — GitHub Pages

Mobile-first Life Score app replica based on the provided reference screen.

## Upload to GitHub Pages
1. Create a new GitHub repository.
2. Upload all files from this folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`.
6. Save and open the generated Pages address.

The app stores daily scores in the browser's localStorage, so no server/database is required.


## Updated UI
- Browser page zoom is disabled (`user-scalable=no`, maximum/minimum scale 1).
- Purple theme is applied across the app and via `theme-color` for supported browser chrome.
- Plus/minus controls are replaced by a 1–10 score picker: tap the number, then tap the desired score.

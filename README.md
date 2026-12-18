# Don't Get Fat! PWA
Phone/tablet/Mac front end for Gary's Google Sheet tracker. Sheet stays the database;
the bound Apps Script syncs Diary<->Log.

## One-time setup (Gary)
1. console.cloud.google.com -> create project -> enable Google Sheets API.
2. OAuth consent screen: External, add yourself as test user.
3. Credentials -> OAuth client ID -> Web application.
   Authorized JavaScript origins: the GitHub Pages URL (and http://localhost:8000 for testing).
4. Paste the client ID into CONFIG.clientId in index.html.

## Publish (GitHub Pages)
Push this folder to a repo, Settings -> Pages -> deploy from main branch root.
Then open the Pages URL on phone/tablet -> Add to Home Screen; on Mac, Chrome -> Install app.

## Local test
python3 -m http.server 8000

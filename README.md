# Tiny Steps — standalone browser/PWA version

This folder is a complete client-side Progressive Web App.

## Easiest way to use it

Because browsers restrict service workers when opening local files directly, use a simple local web server during testing.

### Option A — Python

If Python is installed:

1. Open a terminal in this folder.
2. Run:
   `python -m http.server 8080`
3. On the same computer, visit:
   `http://localhost:8080`
4. To use it on your Android phone, put the folder on a computer that is reachable by the phone, or deploy the folder to any static web host.

### Option B — Static hosting

Upload the five files to a static host that serves HTTPS. No backend is required.

Once opened on Android Chrome, use Chrome's menu and choose **Add to Home screen** / **Install app** (wording can vary).

## Privacy

All profile, assessment, completion, and feedback data is stored in the browser's localStorage. This version sends no child data to a server and contains no analytics or advertising.

Clearing the browser's site data will erase the local app data.

## Evidence base

CDC:
- https://www.cdc.gov/act-early/milestones/15-months.html
- https://www.cdc.gov/act-early/milestones/18-months.html
- https://www.cdc.gov/act-early/digital-online-checklist/15-months.html

Harvard Center on the Developing Child:
- https://developingchild.harvard.edu/key-concept/serve-and-return/
- https://developingchild.harvard.edu/topic/play/

WHO:
- https://www.who.int/publications/i/item/9789241550536

## Scope

This is an activity/planning app, not a medical device, developmental diagnostic tool, or substitute for pediatric care.

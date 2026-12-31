# Convention website

A small website with the schedule, session pages, handouts, surveys and contact links.
You only ever need to edit **`data.js`** (the words) and add files to **`handouts/`**.

## Look at it on your computer

Double-click `index.html`. It opens in your browser.

To see what "Happening now" will look like during the convention, add this to the end of
the address: `?now=2027-02-20T09:45` (change the date and time as you like).

## Change a session

1. Open `data.js` (any text editor, or the pencil button on GitHub).
2. Find the session by its title.
3. Change the words between the `"quotes"`. Keep the quotes and commas.
4. Save, then refresh the page.

- **Time:** `start` and `end` use the 24-hour clock (`"14:00"` is 2 PM). `approx: true` shows a `~` before the end time.
- **Room:** `room: "Room 2269"`
- **Presenters:** `presenters: [ "First Person", "Second Person" ]`
- **Presenter details (optional):** `{ name: "Full Name", title: "Job title", about: "One line", link: "https://..." }` shows the extra lines on the session page.
- **Description:** put it in `about: "..."`
- **Quotes inside your text:** use curly quotes `“like this”`, not straight ones.

**Confirming a name:** entries like `{ name: "", confirmed: false }` show as "TBA". When the person
says yes, type their name between the quotes and change `false` to `true`.

> `data.js` is public, so don't type a name into it until it can be shared.

If the site suddenly says the schedule could not load, there is a missing quote or comma near
your last change.

## Add a handout

Each session has a folder in `handouts/` named after its `id` in `data.js`.

**A PDF**

1. Put the PDF in that session's folder, for example `handouts/t1-social-media/`.
2. In `data.js`, list it in that session's `handouts`:

```js
handouts: [
  { title: "Discussion guide", file: "discussion-guide.pdf" }
]
```

The file name must match exactly, including capital letters.

**A Google Drive file**

1. In Google Drive: Share → General access → **Anyone with the link** (Viewer) → Copy link.
2. Add it:

```js
handouts: [
  { title: "Slides", drive: "https://drive.google.com/file/d/XXXX/view" }
]
```

For more than one handout, separate them with commas.

## Add the survey links

At the top of `data.js`:

```js
surveys: {
  pre: "https://...",
  post: "https://..."
},
```

While a link is empty (`""`), the button says "Coming soon".

## Change the convention name or contacts

At the top of `data.js`: `name`, `phone` and `email`.

## Publish with GitHub Pages (free)

1. Sign in at github.com and create a new **public** repository.
2. Choose **Add file → Upload files**, drag in everything inside this folder, and select **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**,
   then branch **main** and folder **/ (root)**, and Save.
4. Wait a few minutes. The same page shows your web address.

To update later, edit `data.js` on GitHub (pencil button) or upload new files the same way.
Changes can take up to 10 minutes to appear.

Each session has its own address: open the session and use **Share this session**.

## Make the QR code and check-in sign

Do this once you have the web address. You need Python (python.org).

```
py -m pip install segno
py tools/make_sign.py https://your-name.github.io/your-site/
```

This creates a `sign` folder:

- `qr-code.png` and `qr-code.svg`: the QR code, for posters or slides
- `check-in-sign.html`: open it and print it

**Scan the printed sign with a phone before the convention.**

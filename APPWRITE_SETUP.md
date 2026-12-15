# Appwrite setup for Brainy 11+

The Appwrite project is `11plus` (Frankfurt). The database `brainy11` has two tables, `profiles` and `attempts`, each with one text column `data`. Row-level security is on, so each child can only read their own rows. The web app for `brainy11plus.netlify.app` and `localhost` is registered.

## Adding a child (you do this, in the Appwrite console)

Auth → Users → **Create user**:

| Field    | What to enter                                                             |
|----------|---------------------------------------------------------------------------|
| Name     | The child's name, e.g. `Vihaan` (shown in the app)                        |
| Email    | `<name in lowercase, letters and numbers only>@brainy11plus.app`, e.g. `vihaan@brainy11plus.app` |
| Password | `Brainy-` followed by their 4-digit PIN, e.g. `Brainy-1234`               |
| Phone    | leave blank                                                               |

The child then signs in on the website with **name** (`Vihaan`) and **PIN** (`1234`). The app builds the email and password for them.

- The name they type is matched on letters and numbers only, so `Vihaan`, `vihaan` and `VIHAAN` all work.
- To change a PIN: open the user in the console, then Password, and set `Brainy-<new PIN>`.
- To remove a child: delete the user. Their rows can be deleted under Databases → brainy11.
- The first time a child signs in they pick an icon. It is saved on their user (Prefs → `avatar`) and shows on any device.

## Where things are saved

- **Name and icon**: the Appwrite user (name, and prefs `avatar`).
- **Year, county, gender, study plan**: table `profiles`, row ID = the user's ID.
- **Every practice and exam attempt**: table `attempts`, one row each, readable only by that child. You can see all rows in the console.

## Notes

- Appwrite limits repeated wrong sign-ins, so a 4-digit PIN cannot be guessed quickly.
- No API key is used or needed. The endpoint and project ID in `src/lib/appwrite.ts` are public identifiers. Override them with `VITE_APPWRITE_ENDPOINT` and `VITE_APPWRITE_PROJECT` if you ever move projects.
- If the internet drops, attempts are kept on the device and uploaded at the next sign-in.

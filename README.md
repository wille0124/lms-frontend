# LMS Frontend

Det här är frontenden för LMS-projektet.

Den är byggd med Next.js och använder tre separata ASP.NET Core Web API-tjänster.

## Funktioner

* Login
* Mina kurser
* Uppgifter
* Min profil
* Navigation
* Logout

Designen utgår från Figma-filen för Shiko LMS, men bara de delar som behövs för projektets funktioner är byggda.

## Teknik

* Next.js
* React
* TypeScript
* Tailwind CSS

## Backend

Frontenden använder:

* AuthService – `http://localhost:5025`
* CourseService – `http://localhost:5114`
* AssignmentService – `http://localhost:5122`

Kommunikationen sker med vanliga REST-anrop.

## Sidor

* `/login`
* `/courses`
* `/assignments`
* `/profile`

## Login

När användaren loggar in sparas en access token i webbläsaren.

Sidor som kräver login kontrollerar att token finns.

## Starta projektet

Installera paketen:

`npm install`

Starta sedan projektet:

`npm run dev`

Frontenden kör på:

`http://localhost:3000`

För att alla funktioner ska fungera behöver även de tre backend-tjänsterna vara startade.

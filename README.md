# LMS Frontend

Frontend för LMS-projektet.

Applikationen är byggd med Next.js och använder tre separata ASP.NET Core Web API-tjänster.

## Funktioner

- Login
- Visa kurser
- Visa uppgifter
- Visa användarprofil
- Skyddade sidor för inloggade användare
- Navigation och logout

Designen utgår från Figma-underlaget för Shiko LMS, men endast de delar som behövs för projektets tre microservices har implementerats.

## Teknik

- Next.js
- React
- TypeScript
- Tailwind CSS

## Backend

Frontenden kommunicerar med:

- AuthService – `http://localhost:5025`
- CourseService – `http://localhost:5114`
- AssignmentService – `http://localhost:5122`

Kommunikationen sker via HTTP och REST.

## Sidor

- `/login`
- `/courses`
- `/assignments`
- `/profile`

## Säkerhet

Efter lyckad login sparas en access token lokalt i webbläsaren.

Skyddade sidor kontrollerar att en token finns. Profile-sidan använder token när den anropar den skyddade endpointen i AuthService.

## Köra projektet lokalt

Installera dependencies:

`npm install`

Starta utvecklingsservern:

`npm run dev`

Frontend kör sedan på:

`http://localhost:3000`

För att alla funktioner ska fungera behöver AuthService, CourseService och AssignmentService också vara startade.
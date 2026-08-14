# Projektdokumentation – Shiko LMS

## Om projektet

Shiko LMS är ett enkelt Learning Management System som består av en frontend i Next.js och tre microservices i ASP.NET Core Web API.

Tjänsterna är:

* AuthService
* CourseService
* AssignmentService

Jag har försökt hålla lösningen enkel och dela upp den så att varje tjänst har ett tydligt ansvar.

## Frontend och Figma

Figma-filen användes som grund för hur systemet skulle se ut.

Jag har inte byggt hela designen utan bara de delar som behövs för funktionerna i mina tre tjänster.

Frontenden innehåller:

* Login
* Mina kurser
* Uppgifter
* Min profil
* Navigation
* Logout

## AuthService

AuthService sköter användare och inloggning.

Här kan en användare registrera sig och logga in. Efter login får användaren en access token som används för skyddade anrop.

ASP.NET Core Identity används för användarhanteringen.

## CourseService

CourseService sköter kurser.

Det går att:

* visa kurser
* visa en specifik kurs
* skapa en kurs
* ändra en kurs
* ta bort en kurs

Data sparas med Entity Framework Core i en SQL-databas.

## AssignmentService

AssignmentService sköter uppgifter.

Det går att:

* visa uppgifter
* visa en specifik uppgift
* visa uppgifter för en viss kurs
* skapa en uppgift
* ändra en uppgift
* ta bort en uppgift

Varje uppgift har ett `CourseId` som visar vilken kurs den hör till.

## Kommunikation

Frontenden kommunicerar med de tre API:erna genom REST-anrop.

Det passade bra här eftersom frontenden mest behöver hämta eller skicka vanlig data till tjänsterna. Jag såg därför inget behov av till exempel SignalR, gRPC eller Service Bus i den här lösningen.

## Databaser

Varje tjänst har en egen lokal databas:

* AuthService – `LmsAuthDb`
* CourseService – `LmsCourseDb`
* AssignmentService – `LmsAssignmentDb`

CourseService och AssignmentService använder inte varandras databastabeller direkt.

## Säkerhet

AuthService använder ASP.NET Core Identity och access tokens.

Sidor som kräver login kontrollerar att det finns en token innan de visas.

I CourseService och AssignmentService skyddas funktioner som skapar, ändrar eller tar bort data med API-nyckel.

API-nycklarna sparas med User Secrets och ligger därför inte direkt i koden eller på GitHub.

## Swagger

Alla tre API:er har Swagger.

Jag har använt det för att kunna se vilka endpoints som finns och för att testa API:erna under utvecklingen.

## Testning

Jag har testat hela flödet från frontend till backend, bland annat:

* registrering och login
* användarprofil
* hämta kurser
* skapa, ändra och ta bort kurser
* hämta uppgifter
* skapa, ändra och ta bort uppgifter
* navigation och logout
* skyddade API-anrop

CourseService har också två enkla xUnit-tester som testar API-nyckelkontrollen.

## GitHub

Projektet är uppdelat i fyra repositories:

* `lms-auth-service`
* `lms-course-service`
* `lms-assignment-service`
* `lms-frontend`

Git och GitHub har använts för att spara och versionshantera projekten.

## Publicering

Lösningen är byggd så att den kan publiceras i exempelvis Azure.

API:erna kan publiceras som App Services och databaserna kan flyttas till Azure SQL. Känsliga värden som API-nycklar och connection strings ska då läggas i konfigurationen i Azure och inte direkt i koden.



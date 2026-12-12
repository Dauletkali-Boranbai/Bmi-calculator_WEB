# Assignment 1 — BMI Calculator with Routing in Node.js

**Name:** Dauletkali Boranbay
**Group:** SE-2513
**Course:** WEB Technologies 2 (Back End)

## Objective

To learn Node.js routing and HTTP request handling by building a web service that calculates the Body Mass Index (BMI) from the user's weight and height.

## How to run

```bash
npm install
npm start
```

Then open http://localhost:3000.

## Project structure

| Path | Responsibility |
|---|---|
| `app.js` | Creates the Express server, connects middleware and routes |
| `routes/bmi.js` | `GET /` and `POST /calculate-bmi` |
| `utils/bmi.js` | Validation, BMI formula, category |
| `views/page.js` | Builds the HTML page |
| `public/style.css` | Styling |
| `public/validate.js` | Client-side validation |

## Steps

### Step 1. Project setup

I initialized the project with `npm init -y` and installed Express with `npm install express`.

![Project setup](screenshots/00-setup.png)

### Step 2. Express server and middleware

`app.js` starts a server on port 3000. `express.urlencoded({ extended: true })` reads the form data and makes it available in `req.body`. `express.static` serves the CSS and JavaScript files from `public/`.

![Server code](screenshots/00-server.png)

### Step 3. GET / — input form

The route returns an HTML form with two fields: weight in kilograms and height in meters.

![Input form](screenshots/01-form.png)

### Step 4. POST /calculate-bmi — calculation and categories

The route reads `req.body`, validates both values and calculates `BMI = weight / height²`.

| Category | Range | Color |
|---|---|---|
| Underweight | BMI < 18.5 | blue |
| Normal weight | 18.5 ≤ BMI < 25 | green |
| Overweight | 25 ≤ BMI < 30 | yellow |
| Obese | BMI ≥ 30 | red |

The ranges in the task (up to 24.9 and up to 29.9) leave small gaps, for example 24.95 has no category. I used 25 and 30 as the upper limits so that every value belongs to exactly one category. The BMI is rounded down to one decimal, so the displayed number always matches its category.

**Underweight**

![Underweight](screenshots/02-underweight.png)

**Normal weight**

![Normal weight](screenshots/03-normal.png)

**Overweight**

![Overweight](screenshots/04-overweight.png)

**Obese**

![Obese](screenshots/05-obese.png)

### Step 5. Validation

The server checks that both values are present, finite and greater than 0. Otherwise it responds with status `400 Bad Request` and an error message. The browser also checks the values before sending the form, but the server check is the important one, because a request can be sent without the browser (for example with `curl`).

**Client-side message**

![Invalid input](screenshots/06-invalid.png)

**Server response to a request sent with curl**

![Server returns 400](screenshots/06-server-400.png)

### Step 6. Styling and responsive layout

The page is a centered card with a maximum width of 380px, so it fits both desktop and mobile screens. The result block changes color according to the category.

![Mobile view](screenshots/07-mobile.png)

## Summary and reflection

I first set up the server and the form, then added the calculation route, validation and styling. I split the code into routes, logic and view, so each file has one responsibility and is easy to change. The main things I learned are how the request–response cycle works, why middleware is needed to read form data, and why input must be validated on the server. A possible improvement is to use a template engine such as EJS and to add automated tests.

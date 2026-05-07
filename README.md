# Cars Dealership Full-Stack Capstone

This project is a full-stack Cars Dealership application built as part of the IBM Full-Stack Software Developer Capstone. It combines a Django web application, a React frontend, a Node.js microservice for dealership and review data, and a Flask microservice for sentiment analysis.

## Features

- Browse dealership branches across the United States
- Filter dealerships by state
- View dealer details and customer reviews
- Register, log in, and log out users
- Submit a review for a selected dealer
- Retrieve car makes and models from the Django app
- Run a lightweight CI workflow with GitHub Actions

## Project Structure

- `server/frontend/static` contains the Django-rendered static pages
- `server/frontend/src` contains the React single-page application
- `server/djangoapp` contains Django models, views, proxy APIs, and routing
- `server/database` contains the Node.js dealership and review microservice
- `server/djangoapp/microservices` contains the Flask sentiment analyzer

## Local Services

- Django app: `http://127.0.0.1:8000/`
- Dealership data service: `http://127.0.0.1:3030/`
- Sentiment analyzer: `http://127.0.0.1:5050/`

## Main Endpoints

- `/djangoapp/get_dealers`
- `/djangoapp/get_dealers/<state>`
- `/djangoapp/dealer/<id>`
- `/djangoapp/reviews/dealer/<id>`
- `/djangoapp/get_cars`
- `/djangoapp/login`
- `/djangoapp/logout`
- `/djangoapp/registration`
- `/djangoapp/add_review`

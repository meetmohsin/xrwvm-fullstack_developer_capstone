import json
import logging
from datetime import datetime

from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.http import JsonResponse
from django.shortcuts import render
from django.views.decorators.csrf import csrf_exempt

from .models import CarModel
from .populate import initiate
from .restapis import analyze_review_sentiments, get_request, post_review


logger = logging.getLogger(__name__)


def home(request):
    return render(request, "Home.html")


def about(request):
    return render(request, "About.html")


def contact(request):
    return render(request, "Contact.html")


def spa(request, *args, **kwargs):
    return render(request, "index.html")


def get_cars(request):
    if CarModel.objects.count() == 0:
        initiate()

    cars = [
        {
            "id": car.id,
            "CarMake": car.car_make.name,
            "CarModel": car.name,
            "Type": car.type,
            "Year": car.year,
            "DealerID": car.dealer_id,
            "Mileage": car.mileage,
        }
        for car in CarModel.objects.select_related("car_make").order_by(
            "car_make__name", "name", "year"
        )
    ]
    return JsonResponse({"status": 200, "CarModels": cars})


def get_dealers(request, state="All"):
    if state == "All":
        dealers = get_request("/fetchDealers")
    else:
        dealers = get_request(f"/fetchDealers/{state}")
    return JsonResponse({"status": 200, "dealers": dealers})


@csrf_exempt
def login_user(request):
    data = json.loads(request.body)
    username = data["userName"]
    password = data["password"]
    user = authenticate(username=username, password=password)
    response_data = {"userName": username}
    if user is not None:
        login(request, user)
        response_data = {
            "userName": username,
            "firstName": user.first_name,
            "lastName": user.last_name,
            "status": "Authenticated",
        }
    return JsonResponse(response_data)


def logout_request(request):
    logout(request)
    return JsonResponse({"status": "Logged out"})


@csrf_exempt
def registration(request):
    data = json.loads(request.body)
    username = data.get("userName", "").strip()
    password = data.get("password", "").strip()
    first_name = data.get("firstName", "").strip()
    last_name = data.get("lastName", "").strip()
    email = data.get("email", "").strip()

    if not all([username, password, first_name, last_name, email]):
        return JsonResponse({"status": 400, "message": "All fields are required."})

    if User.objects.filter(username=username).exists():
        return JsonResponse({"status": 409, "message": "User already exists."})

    user = User.objects.create_user(
        username=username,
        password=password,
        first_name=first_name,
        last_name=last_name,
        email=email,
    )
    login(request, user)
    return JsonResponse(
        {
            "status": 200,
            "userName": username,
            "firstName": first_name,
            "lastName": last_name,
            "message": "Registration successful.",
        }
    )


def get_dealerships(request):
    return render(request, "index.html")


def get_dealer_reviews(request, dealer_id):
    reviews = get_request(f"/fetchReviews/dealer/{dealer_id}")
    for review in reviews:
        review["sentiment"] = analyze_review_sentiments(review["review"])["sentiment"]
    return JsonResponse({"status": 200, "reviews": reviews})


def get_dealer_details(request, dealer_id):
    dealer = get_request(f"/fetchDealer/{dealer_id}")
    return JsonResponse({"status": 200, "dealer": dealer})


@csrf_exempt
def add_review(request):
    if request.method != "POST":
        return JsonResponse({"status": 405, "message": "Method not allowed."})

    data = json.loads(request.body)
    review_payload = {
        "name": data.get(
            "name", request.user.username if request.user.is_authenticated else "Guest"
        ),
        "dealership": int(data["dealership"]),
        "review": data["review"],
        "purchase": bool(data.get("purchase", True)),
        "purchase_date": data.get(
            "purchase_date", datetime.utcnow().strftime("%Y-%m-%d")
        ),
        "car_make": data.get("car_make", ""),
        "car_model": data.get("car_model", ""),
        "car_year": int(data.get("car_year", 2023)),
    }
    post_review(review_payload)
    return JsonResponse({"status": 200, "message": "Review posted successfully."})

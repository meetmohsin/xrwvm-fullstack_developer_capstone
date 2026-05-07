import json
from pathlib import Path

from .models import CarMake, CarModel


def initiate():
    data_file = (
        Path(__file__).resolve().parent.parent
        / "database"
        / "data"
        / "car_records.json"
    )
    with data_file.open(encoding="utf-8") as handle:
        car_records = json.load(handle)["cars"]

    for entry in car_records:
        car_make, _ = CarMake.objects.get_or_create(
            name=entry["make"],
            defaults={
                "description": f"{entry['make']} vehicles available at our dealerships.",
                "country": "United States",
            },
        )
        CarModel.objects.get_or_create(
            car_make=car_make,
            name=entry["model"],
            year=entry["year"],
            defaults={
                "type": entry["bodyType"],
                "dealer_id": entry["dealer_id"],
                "mileage": entry["mileage"],
            },
        )

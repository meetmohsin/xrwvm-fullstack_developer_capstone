from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models


class CarMake(models.Model):
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)
    country = models.CharField(max_length=100, blank=True)

    def __str__(self):
        return self.name


class CarModel(models.Model):
    SEDAN = "Sedan"
    SUV = "SUV"
    WAGON = "WAGON"
    HATCHBACK = "Hatchback"
    COUPE = "Coupe"
    CONVERTIBLE = "Convertible"
    TRUCK = "Truck"

    BODY_CHOICES = [
        (SEDAN, "Sedan"),
        (SUV, "SUV"),
        (WAGON, "WAGON"),
        (HATCHBACK, "Hatchback"),
        (COUPE, "Coupe"),
        (CONVERTIBLE, "Convertible"),
        (TRUCK, "Truck"),
    ]

    car_make = models.ForeignKey(
        CarMake, related_name="models", on_delete=models.CASCADE
    )
    name = models.CharField(max_length=100)
    dealer_id = models.IntegerField(default=0)
    type = models.CharField(max_length=20, choices=BODY_CHOICES, default=SEDAN)
    year = models.IntegerField(
        validators=[MinValueValidator(2015), MaxValueValidator(2023)]
    )
    mileage = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.car_make.name} {self.name}"

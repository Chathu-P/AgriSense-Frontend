class WeatherService:
    LOCATIONS = {
        "kandy": {
            "name": "Kandy",
            "latitude": 7.2906,
            "longitude": 80.6337,
        },
        "matale": {
            "name": "Matale",
            "latitude": 7.4675,
            "longitude": 80.6234,
        },
        "kurunegala": {
            "name": "Kurunegala",
            "latitude": 7.4818,
            "longitude": 80.3609,
        },
    }

    def resolve_location(self, location: str) -> dict:
        normalized_location = location.strip().lower()

        coordinates = self.LOCATIONS.get(normalized_location)

        if not coordinates:
            raise ValueError(
                f"Unsupported weather location: {location}"
            )

        return coordinates
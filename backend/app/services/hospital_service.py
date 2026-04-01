import httpx
import math
from app.models.hospital import Hospital, HospitalResponse
from app.config import settings


class HospitalService:
    async def find_nearby(self, latitude: float, longitude: float, radius: int = 5000) -> HospitalResponse:
        """Find nearby hospitals using OpenStreetMap Overpass API."""
        query = f"""
        [out:json][timeout:25];
        (
          node["amenity"="hospital"](around:{radius},{latitude},{longitude});
          way["amenity"="hospital"](around:{radius},{latitude},{longitude});
          relation["amenity"="hospital"](around:{radius},{latitude},{longitude});
          node["amenity"="clinic"](around:{radius},{latitude},{longitude});
        );
        out center body;
        """

        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.get(
                settings.OVERPASS_API_URL,
                params={"data": query}
            )
            response.raise_for_status()
            data = response.json()

        hospitals = []
        for element in data.get("elements", []):
            lat = element.get("lat") or element.get("center", {}).get("lat")
            lon = element.get("lon") or element.get("center", {}).get("lon")

            if lat is None or lon is None:
                continue

            tags = element.get("tags", {})
            name = tags.get("name", "Unknown Hospital/Clinic")

            distance = self._calculate_distance(latitude, longitude, lat, lon)

            hospital = Hospital(
                id=element.get("id", 0),
                name=name,
                latitude=lat,
                longitude=lon,
                distance=round(distance, 2),
                address=tags.get("addr:full", tags.get("addr:street", "")),
                phone=tags.get("phone", tags.get("contact:phone", "")),
                emergency=tags.get("emergency") == "yes",
                website=tags.get("website", tags.get("contact:website", ""))
            )
            hospitals.append(hospital)

        # Sort by distance
        hospitals.sort(key=lambda h: h.distance or 9999)

        return HospitalResponse(
            hospitals=hospitals[:20],
            total=len(hospitals),
            search_radius=radius
        )

    @staticmethod
    def _calculate_distance(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
        """Calculate distance in km using Haversine formula."""
        R = 6371  # Earth's radius in km
        dlat = math.radians(lat2 - lat1)
        dlon = math.radians(lon2 - lon1)
        a = (
            math.sin(dlat / 2) ** 2
            + math.cos(math.radians(lat1))
            * math.cos(math.radians(lat2))
            * math.sin(dlon / 2) ** 2
        )
        c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
        return R * c
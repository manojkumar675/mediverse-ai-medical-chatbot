from fastapi import APIRouter, HTTPException
from app.models.hospital import HospitalRequest, HospitalResponse
from app.services.hospital_service import HospitalService

router = APIRouter()
hospital_service = HospitalService()


@router.post("/nearby", response_model=HospitalResponse)
async def find_nearby_hospitals(request: HospitalRequest):
    try:
        result = await hospital_service.find_nearby(
            latitude=request.latitude,
            longitude=request.longitude,
            radius=request.radius
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/search")
async def search_hospitals(lat: float, lon: float, radius: int = 5000):
    try:
        result = await hospital_service.find_nearby(
            latitude=lat, longitude=lon, radius=radius
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
from pydantic import BaseModel
from typing import List, Optional


class HospitalRequest(BaseModel):
    latitude: float
    longitude: float
    radius: int = 5000  # meters


class Hospital(BaseModel):
    id: int
    name: str
    latitude: float
    longitude: float
    distance: Optional[float] = None
    address: Optional[str] = None
    phone: Optional[str] = None
    emergency: Optional[bool] = None
    website: Optional[str] = None


class HospitalResponse(BaseModel):
    hospitals: List[Hospital]
    total: int
    search_radius: int
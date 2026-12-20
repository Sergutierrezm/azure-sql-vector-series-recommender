from pydantic import BaseModel, Field
from typing import Optional

class SearchRequest(BaseModel):
    query: str = Field(..., min_length=2, description="Descripción o tipo de serie que busca el usuario")
    top_k: int = Field(default=3, ge=1, le=10, description="Cantidad de recomendaciones a devolver")

class ShowItem(BaseModel):
    id: int
    title: str
    genre: str
    release_year: int
    synopsis: str
    affinity_pct: Optional[float] = None

class ShowCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=200, description="Título de la serie")
    genre: str = Field(..., min_length=2, max_length=100, description="Género principal")
    release_year: int = Field(..., ge=1950, le=2030, description="Año de estreno")
    synopsis: str = Field(..., min_length=10, description="Sinopsis detallada")
from datetime import date
from decimal import Decimal

from pydantic import BaseModel, EmailStr, Field


class Employee(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    phone: str | None = Field(default=None, max_length=15)
    department: str = Field(min_length=2, max_length=100)
    designation: str = Field(min_length=2, max_length=100)
    salary: Decimal = Field(ge=0, decimal_places=2)
    joining_date: date

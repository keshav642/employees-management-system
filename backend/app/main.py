from fastapi import FastAPI

from app.routes.employee_routes import router as employee_router

app = FastAPI(
    title="Employee Management System API"
)


@app.get("/")
def home():
    return {
        "message": "Employee Management System API is running"
    }


app.include_router(employee_router)
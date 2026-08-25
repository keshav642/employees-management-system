from fastapi import APIRouter, HTTPException
from app.dao.employee_dao import EmployeeDao
from app.models.employee import Employee

router = APIRouter(prefix="/employees", tags=["Employees"])


@router.post("/")
def create_employee(employee: Employee):
    try:
        employee_id = EmployeeDao.create_employee(
            employee.name,
            employee.email,
            employee.phone,
            employee.department,
            employee.designation,
            employee.salary,
            employee.joining_date
        )

        return {
            "message": "Employee created successfully",
            "employee_id": employee_id
        }

    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get("/")
def get_all_employees():
    employees = EmployeeDao.get_all_employees()

    return [
        {
            "employee_id": employee[0],
            "name": employee[1],
            "email": employee[2],
            "phone": employee[3],
            "department": employee[4],
            "designation": employee[5],
            "salary": employee[6],
            "joining_date": employee[7],
            "created_at": employee[8]
        }
        for employee in employees
    ]


@router.get("/{employee_id}")
def get_employee(employee_id: int):
    employee = EmployeeDao.get_employee_by_id(employee_id)

    if employee is None:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    return {
        "employee_id": employee[0],
        "name": employee[1],
        "email": employee[2],
        "phone": employee[3],
        "department": employee[4],
        "designation": employee[5],
        "salary": employee[6],
        "joining_date": employee[7],
        "created_at": employee[8]
    }


@router.put("/{employee_id}")
def update_employee(employee_id: int, employee: Employee):

    existing_employee = EmployeeDao.get_employee_by_id(employee_id)

    if existing_employee is None:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    updated = EmployeeDao.update_employee(
        employee_id,
        employee.name,
        employee.email,
        employee.phone,
        employee.department,
        employee.designation,
        employee.salary,
        employee.joining_date
    )

    if updated == 0:
        raise HTTPException(
            status_code=400,
            detail="Employee update failed"
        )

    return {
        "message": "Employee updated successfully"
    }


@router.delete("/{employee_id}")
def delete_employee(employee_id: int):

    deleted = EmployeeDao.delete_employee(employee_id)

    if deleted == 0:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    return {
        "message": "Employee deleted successfully"
    }

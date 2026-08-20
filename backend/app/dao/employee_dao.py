from app.database.db import get_connection


class EmployeeDao:

    @staticmethod
    def create_employee(
        name,
        email,
        phone,
        department,
        designation,
        salary,
        joining_date
    ):
        connection = get_connection()

        try:
            cursor = connection.cursor()

            query = """
                INSERT INTO employees
                (name, email, phone, department, designation, salary, joining_date)
                VALUES (%s, %s, %s, %s, %s, %s, %s)
                RETURNING employee_id
            """

            cursor.execute(
                query,
                (
                    name,
                    email,
                    phone,
                    department,
                    designation,
                    salary,
                    joining_date
                )
            )

            employee_id = cursor.fetchone()[0]
            connection.commit()

            return employee_id

        finally:
            cursor.close()
            connection.close()

    @staticmethod
    def get_all_employees():
        connection = get_connection()

        try:
            cursor = connection.cursor()

            cursor.execute("""
                SELECT
                    employee_id,
                    name,
                    email,
                    phone,
                    department,
                    designation,
                    salary,
                    joining_date,
                    created_at
                FROM employees
                ORDER BY employee_id
            """)

            return cursor.fetchall()

        finally:
            cursor.close()
            connection.close()

    @staticmethod
    def get_employee_by_id(employee_id):
        connection = get_connection()

        try:
            cursor = connection.cursor()

            cursor.execute("""
                SELECT
                    employee_id,
                    name,
                    email,
                    phone,
                    department,
                    designation,
                    salary,
                    joining_date,
                    created_at
                FROM employees
                WHERE employee_id = %s
            """, (employee_id,))

            return cursor.fetchone()

        finally:
            cursor.close()
            connection.close()

    @staticmethod
    def update_employee(
        employee_id,
        name,
        email,
        phone,
        department,
        designation,
        salary,
        joining_date
    ):
        connection = get_connection()

        try:
            cursor = connection.cursor()

            cursor.execute("""
                UPDATE employees
                SET
                    name = %s,
                    email = %s,
                    phone = %s,
                    department = %s,
                    designation = %s,
                    salary = %s,
                    joining_date = %s
                WHERE employee_id = %s
            """, (
                name,
                email,
                phone,
                department,
                designation,
                salary,
                joining_date,
                employee_id
            ))

            connection.commit()

            return cursor.rowcount

        finally:
            cursor.close()
            connection.close()

    @staticmethod
    def delete_employee(employee_id):
        connection = get_connection()

        try:
            cursor = connection.cursor()

            cursor.execute(
                "DELETE FROM employees WHERE employee_id = %s",
                (employee_id,)
            )

            connection.commit()

            return cursor.rowcount

        finally:
            cursor.close()
            connection.close()

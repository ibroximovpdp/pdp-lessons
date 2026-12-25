employees = [
    {
        "fixed": ("Jasur Karimov", "15.03.2021", "EMP-1042"),
        "grade": 3,
        "projects": ["NeuroLink-2", "BioSensor X"],
        "status": "active"
    },
    {
        "fixed": ("Malika Yusupova", "02.11.2019", "EMP-0871"),
        "grade": 5,
        "projects": ["GeneEdit Pro"],
        "status": "active"
    },
    {
        "fixed": ("Bobur Rahimov", "20.06.2022", "EMP-1100"),
        "grade": 2,
        "projects": ["BioSensor X"],
        "status": "on leave"
    },
    {
        "fixed": ("Dilnoza Aliyeva", "10.01.2020", "EMP-0950"),
        "grade": 5,
        "projects": [],
        "status": "active"
    },
]

all_projects = {
    "NeuroLink-2": (1, ["ML", "neural networks", "Python"]),
    "BioSensor X": (2, ["electronics", "signal processing"]),
    "GeneEdit Pro": (1, ["bioinformatics", "CRISPR"]),
    "QuantumDot": (3, ["nanotech", "optics"])
}




def find_employee(search):
    for employee in employees:
        name, hire_date, emp_id = employee["fixed"]
        if search == emp_id or search == name:
            return employee
    return None



def add_employee():
    name = input("Ism familiya: ").strip()
    hire_date = input("Ishga olingan sana (kk.oo.yyyy): ").strip()
    emp_id = input("Xodim ID (masalan EMP-1234): ").strip()
    grade_text = input("Grade (raqam): ").strip()
    status = input("Status (active / on leave / terminated): ").strip()


    if name == "" or hire_date == "" or emp_id == "" or grade_text == "":
        print("Xato: hamma maydonni to'ldiring!")
        return

    if not grade_text.isdigit():
        print("Xato: grade raqam bo'lishi kerak!")
        return

    if status != "active" and status != "on leave" and status != "terminated":
        print("Xato: status noto'g'ri!")
        return



    if find_employee(emp_id) is not None:
        print("Xato: bunday ID allaqachon bor!")
        return

    new_employee = {
        "fixed": (name, hire_date, emp_id),
        "grade": int(grade_text),
        "projects": [],
        "status": status
    }
    employees.append(new_employee)
    print("Xodim qo'shildi!")


def find_by_project():
    project_name = input("Loyiha nomi: ").strip()
    if project_name == "":
        print("Xato: loyiha nomi bo'sh!")
        return

    found = []
    for employee in employees:
        if project_name in employee["projects"]:
            found.append(employee["fixed"][0])

    if len(found) == 0:
        print("Bu loyihada hech kim ishlamaydi.")
    else:
        print("Loyihada ishlayotganlar:")
        for name in found:
            print("-", name)


def promote_employee():
    search = input("Xodim ID yoki ismi: ").strip()
    employee = find_employee(search)

    if employee is None:
        print("Xodim topilmadi.")
        return

    amount_text = input("Necha grade oshiramiz (Enter = 1): ").strip()
    if amount_text == "":
        amount = 1
    elif amount_text.isdigit():
        amount = int(amount_text)
    else:
        print("Xato: raqam kiriting!")
        return

    employee["grade"] += amount
    print("Yangi grade:", employee["grade"])


def add_project():
    name = input("Yangi loyiha nomi: ").strip()
    priority_text = input("Priority (raqam): ").strip()
    skills_text = input("Skill'lar (vergul bilan): ").strip()

    if name == "" or priority_text == "" or skills_text == "":
        print("Xato: hamma maydonni to'ldiring!")
        return

    if not priority_text.isdigit():
        print("Xato: priority raqam bo'lishi kerak!")
        return

    if name in all_projects:
        print("Xato: bunday loyiha bor!")
        return

    skills = []
    for skill in skills_text.split(","):
        skills.append(skill.strip())



    all_projects[name] = (int(priority_text), skills)
    print("Loyiha qo'shildi!")


def show_card(employee):
    name, hire_date, emp_id = employee["fixed"]
    print("=" * 30)
    print("Ism:", name)
    print("Ishga olingan sana:", hire_date)
    print("ID:", emp_id)
    print("Grade:", employee["grade"])
    print("Status:", employee["status"])
    print("Loyihalar:")
    if len(employee["projects"]) == 0:
        print("  (yo'q)")
    else:
        for project in employee["projects"]:
            print("  -", project)
    print("=" * 30)


def show_employee_card():
    search = input("Xodim ID yoki ismi: ").strip()
    employee = find_employee(search)
    if employee is None:
        print("Xodim topilmadi.")
    else:
        show_card(employee)


def highest_grade():
    if len(employees) == 0:
        print("Xodimlar yo'q.")
        return



    max_grade = 0
    for employee in employees:
        if employee["grade"] > max_grade:
            max_grade = employee["grade"]


    print("Eng yuqori grade:", max_grade)
    for employee in employees:
        if employee["grade"] == max_grade:
            print("-", employee["fixed"][0])


def unassigned_projects():
    assigned = []
    for employee in employees:
        for project in employee["projects"]:
            if project not in assigned:
                assigned.append(project)




    empty_projects = []
    for project_name in all_projects:
        if project_name not in assigned:
            empty_projects.append(project_name)

    if len(empty_projects) == 0:
        print("Hamma loyihada xodim bor.")
    else:
        print("Xodimi yo'q loyihalar:")
        for project_name in empty_projects:
            print("-", project_name)



def main():
    while True:
        print("\n===== R&D Management =====")
        print("1. Yangi xodim qo'shish")
        print("2. Loyiha bo'yicha xodimlarni topish")
        print("3. Xodimni promote qilish")
        print("4. Yangi loyiha qo'shish")
        print("5. Xodim kartochkasi")
        print("6. Eng yuqori grade'li xodim")
        print("7. Xodimsiz loyihalar")
        print("0. Chiqish")

        choice = input("Tanlang: ").strip()

        if choice == "1":
            add_employee()
        elif choice == "2":
            find_by_project()
        elif choice == "3":
            promote_employee()
        elif choice == "4":
            add_project()
        elif choice == "5":
            show_employee_card()
        elif choice == "6":
            highest_grade()
        elif choice == "7":
            unassigned_projects()
        elif choice == "0":
            print("Xayr!")
            break
        else:
            print("Noto'g'ri tanlov!")


main()
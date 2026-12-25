employees = [
    {
        "fixed": ("Alex Ivanov", "15.03.2021", "EMP-1042"),
        "grade": 3,
        "projects": ["NeuroLink-2", "BioSensor X"],
        "status": "active"
    },
    {
        "fixed": ("Maria Kim", "02.11.2019", "EMP-0871"),
        "grade": 5,
        "projects": ["GeneEdit Pro"],
        "status": "active"
    }
]

all_projects = {
    "NeuroLink-2": (1, ["ML", "neural networks", "Python"]),
    "BioSensor X": (2, ["electronics", "signal processing"]),
    "GeneEdit Pro": (1, ["bioinformatics", "CRISPR"]),
    "QuantumDot": (3, ["nanotech", "optics"])
}



def add_employee():
    name = input("Xodim ismini kiriting: ")
    hire_date = input("Ishga kirgan sanasini kiriting: ")
    employee_id = input("Xodim ID sini kiriting: ")
    grade = int(input("Darajasini kiriting: "))
    status = input("Holatini kiriting (active / on leave / terminated): ")

    if name == "" or hire_date == "" or employee_id == "":
        print("Ma'lumotlar bo‘sh bo‘lmasligi kerak")
    else:
        new_employee = {
            "fixed": (name, hire_date, employee_id),
            "grade": grade,
            "projects": [],
            "status": status
        }

        employees.append(new_employee)
        print("Xodim qo‘shildi")



def find_employees_by_project():
    project_name = input("Loyiha nomini kiriting: ")
    found = False

    for employee in employees:
        if project_name in employee["projects"]:
            print(employee["fixed"][0])
            found = True

    if found == False:
        print("Bu loyihada ishlayotgan xodim topilmadi")



def promote_employee():
    employee_id = input("Xodim ID sini kiriting: ")
    found = False

    for employee in employees:
        if employee["fixed"][2] == employee_id:
            employee["grade"] = employee["grade"] + 1
            print("Yangi daraja:", employee["grade"])
            found = True

    if found == False:
        print("Bunday ID li xodim topilmadi")


def add_project():
    project_name = input("Yangi loyiha nomini kiriting: ")
    priority = int(input("Loyiha ustuvorligini kiriting: "))
    skills_text = input("Kerakli ko‘nikmalarni vergul bilan kiriting: ")

    skills = skills_text.split(",")

    if project_name == "":
        print("Loyiha nomi bo‘sh bo‘lmasligi kerak")
    else:
        all_projects[project_name] = (priority, skills)
        print("Loyiha qo‘shildi")



def display_employee():
    employee_id = input("Xodim ID sini kiriting: ")
    found = False

    for employee in employees:
        if employee["fixed"][2] == employee_id:
            print("Ismi:", employee["fixed"][0])
            print("Ishga kirgan sanasi:", employee["fixed"][1])
            print("ID:", employee["fixed"][2])
            print("Darajasi:", employee["grade"])
            print("Loyihalari:", employee["projects"])
            print("Holati:", employee["status"])
            found = True

    if found == False:
        print("Bunday ID li xodim topilmadi")


def find_highest_grade_employee():
    highest_grade = 0

    for employee in employees:
        if employee["grade"] > highest_grade:
            highest_grade = employee["grade"]

    print("Eng yuqori daraja:", highest_grade)

    for employee in employees:
        if employee["grade"] == highest_grade:
            print("Xodim:", employee["fixed"][0])



def find_unassigned_projects():
    assigned_projects = []

    for employee in employees:
        for project in employee["projects"]:
            if project not in assigned_projects:
                assigned_projects.append(project)

    print("Xodim biriktirilmagan loyihalar:")

    for project_name in all_projects:
        if project_name not in assigned_projects:
            print(project_name)


while True:
    print("\n===== R&D boshqaruv tizimi =====")
    print("1. Xodim qo‘shish")
    print("2. Loyiha bo‘yicha xodimlarni topish")
    print("3. Xodim darajasini oshirish")
    print("4. Loyiha qo‘shish")
    print("5. Xodim ma'lumotlarini ko‘rsatish")
    print("6. Eng yuqori darajali xodimni topish")
    print("7. Biriktirilmagan loyihalarni ko‘rsatish")
    print("0. Dasturdan chiqish")

    choice = input("Tanlovingizni kiriting: ")

    if choice == "1":
        add_employee()
    elif choice == "2":
        find_employees_by_project()
    elif choice == "3":
        promote_employee()
    elif choice == "4":
        add_project()
    elif choice == "5":
        display_employee()
    elif choice == "6":
        find_highest_grade_employee()
    elif choice == "7":
        find_unassigned_projects()
    elif choice == "0":
        print("Dastur tugadi")
        break
    else:
        print("Noto‘g‘ri tanlov")
#!/usr/bin/env python3
"""NEXUS R&D — terminal-based research team and project manager.

Run with: python3 codex.py
Data is saved automatically to nexus_data.json beside this file.
Only the Python standard library is used.
"""

from __future__ import annotations

import csv
import json
import os
import shutil
import sys
import textwrap
from datetime import date, datetime
from pathlib import Path


APP_NAME = "NEXUS R&D"
DATA_FILE = Path(__file__).with_name("nexus_data.json")
STATUSES = ("active", "on leave", "terminated")
SEED = {
    "employees": [
        {"name": "Jasur Karimov", "hire_date": "2021-03-15", "id": "EMP-1042", "grade": 3,
         "status": "active", "projects": ["NeuroLink-2", "BioSensor X"]},
        {"name": "Malika Yusupova", "hire_date": "2019-11-02", "id": "EMP-0871", "grade": 5,
         "status": "active", "projects": ["GeneEdit Pro"]},
        {"name": "Bobur Rahimov", "hire_date": "2022-06-20", "id": "EMP-1100", "grade": 2,
         "status": "on leave", "projects": ["BioSensor X"]},
        {"name": "Dilnoza Aliyeva", "hire_date": "2020-01-10", "id": "EMP-0950", "grade": 5,
         "status": "active", "projects": []},
    ],
    "projects": [
        {"name": "NeuroLink-2", "priority": 1, "skills": ["ML", "Neural networks", "Python"], "description": "Neural interface research"},
        {"name": "BioSensor X", "priority": 2, "skills": ["Electronics", "Signal processing"], "description": "Next-generation biosensor"},
        {"name": "GeneEdit Pro", "priority": 1, "skills": ["Bioinformatics", "CRISPR"], "description": "Precision gene editing"},
        {"name": "QuantumDot", "priority": 3, "skills": ["Nanotech", "Optics"], "description": "Quantum dot materials"},
    ],
}


class UI:
    COLORS = {"cyan": "96", "blue": "94", "green": "92", "yellow": "93", "red": "91", "muted": "90", "white": "97", "bold": "1"}

    def __init__(self):
        self.enabled = sys.stdout.isatty() and os.getenv("NO_COLOR") is None

    def c(self, value: str, color: str) -> str:
        return f"\033[{self.COLORS[color]}m{value}\033[0m" if self.enabled else value

    def clear(self):
        if sys.stdout.isatty():
            os.system("cls" if os.name == "nt" else "clear")

    def line(self, char="─"):
        print(self.c(char * min(shutil.get_terminal_size((90, 24)).columns, 90), "muted"))

    def title(self, title: str, subtitle=""):
        self.clear()
        print(self.c("╔══════════════════════════════════════════════════════════════╗", "cyan"))
        print(self.c("║   N E X U S   /   R & D   O P E R A T I O N S              ║", "cyan"))
        print(self.c("╚══════════════════════════════════════════════════════════════╝", "cyan"))
        print(self.c(f"  {title}", "bold"))
        if subtitle:
            print(self.c(f"  {subtitle}", "muted"))
        self.line()

    def pause(self):
        input("\nDavom etish uchun Enter bosing…")


ui = UI()
db: dict = {}


def save_data():
    temporary = DATA_FILE.with_suffix(".tmp")
    temporary.write_text(json.dumps(db, ensure_ascii=False, indent=2), encoding="utf-8")
    temporary.replace(DATA_FILE)


def load_data():
    global db
    if DATA_FILE.exists():
        try:
            db = json.loads(DATA_FILE.read_text(encoding="utf-8"))
            if not isinstance(db.get("employees"), list) or not isinstance(db.get("projects"), list):
                raise ValueError("data file must contain employee and project lists")
            return
        except (OSError, json.JSONDecodeError, ValueError) as exc:
            print(f"Saqlangan ma'lumotni o'qib bo'lmadi ({exc}). Boshlang'ich baza yuklanadi.")
            input("Enter bosing…")
    db = json.loads(json.dumps(SEED))
    save_data()


def employees():
    return db["employees"]


def projects():
    return db["projects"]


def find_employee(query: str):
    query = query.strip().casefold()
    return next((e for e in employees() if e["id"].casefold() == query or e["name"].casefold() == query), None)


def find_project(query: str):
    query = query.strip().casefold()
    return next((p for p in projects() if p["name"].casefold() == query), None)


def ask(prompt: str, *, default=None) -> str:
    suffix = f" [{default}]" if default is not None else ""
    value = input(f"{prompt}{suffix}: ").strip()
    return value if value else (str(default) if default is not None else "")


def ask_int(prompt: str, minimum=0, maximum=10_000, default=None):
    while True:
        value = ask(prompt, default=default)
        try:
            number = int(value)
            if minimum <= number <= maximum:
                return number
        except ValueError:
            pass
        print(ui.c(f"  {minimum}–{maximum} oralig'ida butun son kiriting.", "red"))


def ask_date(prompt: str, default=None):
    while True:
        value = ask(prompt + " (YYYY-MM-DD)", default=default)
        try:
            return date.fromisoformat(value).isoformat()
        except ValueError:
            print(ui.c("  Sana YYYY-MM-DD ko'rinishida bo'lishi kerak (masalan, 2024-05-19).", "red"))


def table(headers, rows):
    rows = [[str(v) for v in row] for row in rows]
    widths = [max(len(str(headers[i])), *(len(row[i]) for row in rows)) if rows else len(str(headers[i])) for i in range(len(headers))]
    print("  " + "  ".join(ui.c(str(h).ljust(widths[i]), "cyan") for i, h in enumerate(headers)))
    print("  " + "  ".join("─" * w for w in widths))
    for row in rows:
        print("  " + "  ".join(row[i].ljust(widths[i]) for i in range(len(widths))))


def status_label(status):
    color = {"active": "green", "on leave": "yellow", "terminated": "red"}.get(status, "white")
    return ui.c(status.upper(), color)


def dashboard():
    ui.title("Boshqaruv markazi", datetime.now().strftime("%A, %d %B %Y  •  %H:%M"))
    active = sum(e["status"] == "active" for e in employees())
    assigned = sum(bool(p["employees"]) if "employees" in p else any(p["name"] in e["projects"] for e in employees()) for p in projects())
    print(f"  {ui.c(str(len(employees())), 'cyan')} xodim   {ui.c(str(active), 'green')} faol   {ui.c(str(len(projects())), 'yellow')} loyiha   {ui.c(str(assigned), 'blue')} jamoali loyiha")
    print("\n  Bugungi ishlar / ustuvor loyihalar")
    prioritized = sorted(projects(), key=lambda p: (p["priority"], p["name"]))
    for project in prioritized[:5]:
        count = sum(project["name"] in e["projects"] for e in employees())
        indicator = ui.c("●", "green") if count else ui.c("○", "yellow")
        print(f"  {indicator} P{project['priority']}  {project['name']:<22} {count} xodim   {', '.join(project['skills'][:3])}")
    ui.line()
    print("  1  Xodimlar       2  Loyihalar      3  Jamoa taqsimoti")
    print("  4  Tahlil         5  Qidiruv        6  CSV eksport")
    print("  0  Chiqish")


def list_employees():
    ui.title("Xodimlar", f"Jami: {len(employees())}")
    rows = []
    for e in sorted(employees(), key=lambda x: x["name"].casefold()):
        rows.append([e["id"], e["name"], f"G{e['grade']}", e["status"], ", ".join(e["projects"]) or "—"])
    if rows:
        table(["ID", "Ism", "Grade", "Holat", "Loyihalar"], rows)
    else:
        print("  Xodim topilmadi.")
    print("\n  1 Qo'shish   2 Profil   3 Grade oshirish   4 Holatini o'zgartirish   5 O'chirish   0 Orqaga")
    choice = ask("Tanlov")
    if choice == "1":
        add_employee()
    elif choice == "2":
        show_employee()
    elif choice == "3":
        promote_employee()
    elif choice == "4":
        change_status()
    elif choice == "5":
        delete_employee()


def add_employee():
    ui.title("Yangi xodim")
    name = ask("Ism-familiya")
    if not name:
        print(ui.c("Ism bo'sh bo'lmasin.", "red")); ui.pause(); return
    hire_date = ask_date("Ishga kirgan sana", date.today().isoformat())
    emp_id = ask("Xodim ID (EMP-1234)").upper()
    if not emp_id or find_employee(emp_id):
        print(ui.c("ID bo'sh yoki avval ishlatilgan.", "red")); ui.pause(); return
    grade = ask_int("Grade", 1, 10, 1)
    print("  Holat: 1) active  2) on leave  3) terminated")
    status = {"1": "active", "2": "on leave", "3": "terminated"}.get(ask("Tanlov", default="1"), "active")
    employees().append({"name": name, "hire_date": hire_date, "id": emp_id, "grade": grade, "status": status, "projects": []})
    save_data(); print(ui.c("\n✓ Xodim qo'shildi va saqlandi.", "green")); ui.pause()


def show_employee():
    query = ask("Xodim ID yoki ism")
    e = find_employee(query)
    if not e:
        print(ui.c("Xodim topilmadi.", "red")); ui.pause(); return
    ui.title(e["name"], e["id"])
    years = max(0, (date.today() - date.fromisoformat(e["hire_date"])).days // 365)
    print(f"  Ish boshlagan: {e['hire_date']}  •  Tajriba: {years} yil")
    print(f"  Grade: {e['grade']} / 10  •  Holat: {status_label(e['status'])}")
    print("  Loyihalar:")
    for name in e["projects"] or ["Biriktirilmagan"]:
        print(f"    • {name}")
    ui.pause()


def promote_employee():
    e = find_employee(ask("Xodim ID yoki ism"))
    if not e:
        print(ui.c("Xodim topilmadi.", "red")); ui.pause(); return
    amount = ask_int(f"{e['name']} uchun yangi grade (hozir {e['grade']})", 1, 10, min(e["grade"] + 1, 10))
    e["grade"] = amount; save_data()
    print(ui.c(f"✓ Grade yangilandi: {amount}/10", "green")); ui.pause()


def change_status():
    e = find_employee(ask("Xodim ID yoki ism"))
    if not e:
        print(ui.c("Xodim topilmadi.", "red")); ui.pause(); return
    print("  1) active  2) on leave  3) terminated")
    status = {"1": "active", "2": "on leave", "3": "terminated"}.get(ask("Yangi holat"))
    if status:
        e["status"] = status; save_data(); print(ui.c("✓ Holat saqlandi.", "green"))
    ui.pause()


def delete_employee():
    e = find_employee(ask("O'chiriladigan xodim ID yoki ism"))
    if not e:
        print("Xodim topilmadi."); ui.pause(); return
    if ask(f"{e['name']} ni butunlay o'chirish? (ha/yo'q)").casefold() == "ha":
        employees().remove(e)
        for p in projects():
            p.pop("employees", None)
        save_data(); print(ui.c("✓ Xodim o'chirildi.", "green"))
    ui.pause()


def list_projects():
    ui.title("Loyihalar", f"Jami: {len(projects())}")
    rows = []
    for p in sorted(projects(), key=lambda x: (x["priority"], x["name"])):
        team = sum(p["name"] in e["projects"] for e in employees())
        rows.append([f"P{p['priority']}", p["name"], str(team), ", ".join(p["skills"]) or "—"])
    if rows:
        table(["Prioritet", "Loyiha", "Jamoa", "Ko'nikmalar"], rows)
    print("\n  1 Qo'shish   2 Tafsilot   3 O'chirish   0 Orqaga")
    choice = ask("Tanlov")
    if choice == "1": add_project()
    elif choice == "2": project_details()
    elif choice == "3": delete_project()


def add_project():
    ui.title("Yangi loyiha")
    name = ask("Loyiha nomi")
    if not name or find_project(name):
        print(ui.c("Nomi bo'sh yoki bu loyiha allaqachon mavjud.", "red")); ui.pause(); return
    priority = ask_int("Prioritet (1 = eng yuqori)", 1, 5, 3)
    skills = [s.strip() for s in ask("Kerakli ko'nikmalar (vergul bilan)").split(",") if s.strip()]
    desc = ask("Qisqacha tavsif", "Tavsif kiritilmagan")
    projects().append({"name": name, "priority": priority, "skills": skills, "description": desc})
    save_data(); print(ui.c("✓ Loyiha yaratildi.", "green")); ui.pause()


def project_details():
    p = find_project(ask("Loyiha nomi"))
    if not p:
        print("Loyiha topilmadi."); ui.pause(); return
    ui.title(p["name"], f"Prioritet P{p['priority']}")
    print(f"  Tavsif: {p.get('description', '—')}")
    print(f"  Ko'nikmalar: {', '.join(p['skills']) or '—'}")
    team = [e for e in employees() if p["name"] in e["projects"]]
    print("  Jamoa: " + (", ".join(f"{e['name']} ({e['id']})" for e in team) if team else "Hozircha xodim yo'q"))
    ui.pause()


def delete_project():
    p = find_project(ask("O'chiriladigan loyiha nomi"))
    if not p:
        print("Loyiha topilmadi."); ui.pause(); return
    if ask(f"{p['name']} va unga biriktirilgan aloqalarni o'chirish? (ha/yo'q)").casefold() == "ha":
        projects().remove(p)
        for e in employees():
            e["projects"] = [name for name in e["projects"] if name != p["name"]]
        save_data(); print(ui.c("✓ Loyiha o'chirildi.", "green"))
    ui.pause()


def team_assignment():
    ui.title("Jamoa taqsimoti", "Xodimni loyihaga biriktirish yoki loyihadan olish")
    if not projects() or not employees():
        print("Xodim va loyiha bo'lishi kerak."); ui.pause(); return
    for i, p in enumerate(projects(), 1):
        print(f"  {i}. {p['name']}  (P{p['priority']}, {sum(p['name'] in e['projects'] for e in employees())} xodim)")
    n = ask_int("Loyiha raqami", 1, len(projects()))
    p = projects()[n - 1]
    print("\n  Xodimlar:")
    for i, e in enumerate(employees(), 1):
        mark = "●" if p["name"] in e["projects"] else "○"
        print(f"  {i}. {mark} {e['name']} ({e['id']}) — {e['status']}")
    n = ask_int("Xodim raqami", 1, len(employees()))
    e = employees()[n - 1]
    if p["name"] in e["projects"]:
        e["projects"].remove(p["name"]); action = "loyihadan olindi"
    else:
        e["projects"].append(p["name"]); action = "loyihaga biriktirildi"
    save_data(); print(ui.c(f"✓ {e['name']} {action}.", "green")); ui.pause()


def analytics():
    ui.title("Tahlil va hisobot")
    total, active = len(employees()), sum(e["status"] == "active" for e in employees())
    avg = sum(e["grade"] for e in employees()) / total if total else 0
    print(f"  Xodimlar: {total}  •  Faol: {active}  •  Ta'tilda: {sum(e['status']=='on leave' for e in employees())}  •  O'rtacha grade: {avg:.1f}")
    grades = {g: sum(e["grade"] == g for e in employees()) for g in range(1, 11)}
    print("\n  Grade taqsimoti")
    for grade, count in grades.items():
        if count:
            print(f"  G{grade}  {'█' * count} {count}")
    print("\n  Loyiha yuklamasi")
    for p in sorted(projects(), key=lambda x: (x["priority"], x["name"])):
        team = [e for e in employees() if p["name"] in e["projects"]]
        bar = "█" * len(team) or "·"
        print(f"  P{p['priority']} {p['name']:<20} {bar} ({len(team)})")
    unassigned = [p["name"] for p in projects() if not any(p["name"] in e["projects"] for e in employees())]
    print("\n  Xodimsiz loyihalar: " + (", ".join(unassigned) if unassigned else "yo'q"))
    if employees():
        top = max(e["grade"] for e in employees())
        print("  Eng yuqori grade: " + ", ".join(e["name"] for e in employees() if e["grade"] == top) + f" ({top})")
    ui.pause()


def search():
    ui.title("Tezkor qidiruv")
    query = ask("Ism, ID, loyiha yoki ko'nikma")
    if not query:
        return
    q = query.casefold()
    matches = [e for e in employees() if q in e["name"].casefold() or q in e["id"].casefold() or any(q in p.casefold() for p in e["projects"])]
    p_matches = [p for p in projects() if q in p["name"].casefold() or any(q in skill.casefold() for skill in p["skills"])]
    print("\n  Xodimlar:")
    for e in matches:
        print(f"  • {e['name']} ({e['id']}) — G{e['grade']} — {', '.join(e['projects']) or 'loyihasiz'}")
    print("  Loyihalar:")
    for p in p_matches:
        print(f"  • {p['name']} — P{p['priority']} — {', '.join(p['skills'])}")
    if not matches and not p_matches:
        print("  Mos natija topilmadi.")
    ui.pause()


def export_csv():
    target = DATA_FILE.with_name("nexus_report.csv")
    with target.open("w", newline="", encoding="utf-8-sig") as f:
        writer = csv.writer(f)
        writer.writerow(["ID", "Ism", "Ish boshlagan sana", "Grade", "Holat", "Loyihalar"])
        for e in employees():
            writer.writerow([e["id"], e["name"], e["hire_date"], e["grade"], e["status"], "; ".join(e["projects"])])
    print(ui.c(f"✓ Hisobot yaratildi: {target}", "green")); ui.pause()


def main():
    load_data()
    while True:
        dashboard()
        choice = ask("Buyruq")
        if choice == "1": list_employees()
        elif choice == "2": list_projects()
        elif choice == "3": team_assignment()
        elif choice == "4": analytics()
        elif choice == "5": search()
        elif choice == "6": export_csv()
        elif choice == "0":
            print(ui.c("\n  NEXUS tizimidan chiqildi. Ma'lumotlar saqlangan. Xayr!", "cyan")); break
        else:
            print(ui.c("  Noto'g'ri buyruq. 0–6 oralig'ida tanlang.", "red"))


if __name__ == "__main__":
    try:
        main()
    except (KeyboardInterrupt, EOFError):
        print("\n\nNEXUS yopildi. Oxirgi saqlangan ma'lumotlar joyida.")

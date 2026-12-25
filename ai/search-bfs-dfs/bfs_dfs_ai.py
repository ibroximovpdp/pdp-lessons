#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
╔══════════════════════════════════════════════════════════════════╗
║   BFS va DFS  —  SUN'IY INTELLEKT sohasidagi amaliy qo'llanmalar  ║
╚══════════════════════════════════════════════════════════════════╝

Uy vazifasi: "Where BFS and DFS are used in real life"

Bu fayl 5 ta HAQIQIY masalani yechib ko'rsatadi:

  1) Graf bo'ylab BFS / DFS  .................... asos (poydevor)
  2) Ijtimoiy tarmoq  ........................... do'st tavsiyasi + tanish zanjiri  [BFS]
  3) Labirint  .................................. DFS yaratadi, BFS yechadi
  4) 8-puzzle (surma boshqotirma) ............... AI state-space search           [BFS]
  5) Kurs prerequisite  ......................... DFS topological sort + sikl aniqlash

Ishlatish:
    python3 bfs_dfs_ai.py

Faqat standart kutubxona ishlatiladi — hech narsa o'rnatish shart emas.
"""

from __future__ import annotations

import os
import random
import sys
import time
from collections import deque
from typing import Dict, List, Optional, Sequence, Set, Tuple

# ──────────────────────────────────────────────────────────────────
#  RANGLAR (terminal qo'llasa chiroyli chiqadi, qo'llamasa o'chadi)
# ──────────────────────────────────────────────────────────────────

_TTY = sys.stdout.isatty() and not os.environ.get("NO_COLOR")

if _TTY:
    BOLD = "\033[1m"
    DIM = "\033[2m"
    RED = "\033[91m"
    GREEN = "\033[92m"
    YELLOW = "\033[93m"
    BLUE = "\033[94m"
    MAGENTA = "\033[95m"
    CYAN = "\033[96m"
    RESET = "\033[0m"
else:
    BOLD = DIM = RED = GREEN = YELLOW = BLUE = MAGENTA = CYAN = RESET = ""


def section(num: int, title: str) -> None:
    """Ekranda chiroyli sarlavha chiqaradi."""
    bar = "═" * 66
    print()
    print(f"{BOLD}{CYAN}╔{bar}╗{RESET}")
    print(f"{BOLD}{CYAN}║ {title[:64]:<64} ║{RESET}")
    print(f"{BOLD}{CYAN}╚{bar}╝{RESET}")


def info(text: str) -> None:
    print(f"{DIM}   {text}{RESET}")


def ok(text: str) -> None:
    print(f"   {GREEN}✔{RESET} {text}")


# ══════════════════════════════════════════════════════════════════
#  1. ASOS: GRAF USTIDA BFS VA DFS
# ══════════════════════════════════════════════════════════════════

Graph = Dict[str, List[str]]


def bfs(graph: Graph, start: str) -> Tuple[List[str], Dict[str, Optional[str]], Dict[str, int]]:
    """
    BFS — Breadth-First Search (kenglikka qarab qidirish).

    Queue (FIFO) ishlatadi: birinchi kirgan birinchi chiqadi.
    Qatlamma-qatlam yuradi  ->  ENG QISQA YO'LNI KAFOLATLAYDI.

    Qaytaradi: (tashrif tartibi, ota-tugunlar, masofalar)
    """
    visited: Set[str] = {start}
    parent: Dict[str, Optional[str]] = {start: None}
    dist: Dict[str, int] = {start: 0}
    order: List[str] = []

    queue = deque([start])                      # ◄── navbat
    while queue:
        node = queue.popleft()                  # navbatning BOSHIDAN olamiz
        order.append(node)

        for nb in graph.get(node, []):
            if nb not in visited:
                visited.add(nb)
                parent[nb] = node
                dist[nb] = dist[node] + 1
                queue.append(nb)                # navbatning OXIRIGA qo'shamiz

    return order, parent, dist


def dfs(graph: Graph, start: str) -> Tuple[List[str], Dict[str, Optional[str]]]:
    """
    DFS — Depth-First Search (chuqurlikka qarab qidirish).

    Stack (LIFO) ishlatadi: oxirgi kirgan birinchi chiqadi.
    Iloji boricha chuqurga ketadi, keyin orqaga qaytadi (backtrack).
    """
    visited: Set[str] = set()
    parent: Dict[str, Optional[str]] = {}
    order: List[str] = []

    stack = [start]                             # ◄── stack
    parent[start] = None

    while stack:
        node = stack.pop()                      # stackning OXIRIDAN olamiz
        if node in visited:
            continue
        visited.add(node)
        order.append(node)

        # reversed(): chiqish tartibi rekursiv DFS bilan bir xil bo'lsin
        for nb in reversed(graph.get(node, [])):
            if nb not in visited:
                if nb not in parent:
                    parent[nb] = node
                stack.append(nb)

    return order, parent


def reconstruct_path(parent: Dict[str, Optional[str]], goal: str) -> Optional[List[str]]:
    """Ota-tugunlar zanjiridan yo'lni tiklaydi."""
    if goal not in parent:
        return None
    path: List[str] = []
    node: Optional[str] = goal
    while node is not None:
        path.append(node)
        node = parent.get(node)
    return path[::-1]


def demo_basic_graph() -> None:
    section(1, "ASOS: graf ustida BFS va DFS")

    graph: Graph = {
        "A": ["B", "C"],
        "B": ["A", "D", "E"],
        "C": ["A", "F"],
        "D": ["B"],
        "E": ["B", "F"],
        "F": ["C", "E"],
    }

    print(f"\n   {BOLD}Graf (qo'shnilar ro'yxati):{RESET}")
    for node, nbrs in graph.items():
        print(f"      {YELLOW}{node}{RESET} ──> {', '.join(nbrs)}")

    print(f"\n   {DIM}Ko'rinishi:{RESET}")
    print("            A")
    print("           / \\")
    print("          B   C")
    print("         / \\   \\")
    print("        D   E - F")

    bfs_order, _, dist = bfs(graph, "A")
    dfs_order, _ = dfs(graph, "A")

    print()
    ok(f"{BOLD}BFS{RESET} tashrif tartibi:  {' -> '.join(bfs_order)}")
    info("sababi: A, keyin uning qo'shnilari (B, C), keyin 2-qatlam (D, E, F)")
    print()
    ok(f"{BOLD}DFS{RESET} tashrif tartibi:  {' -> '.join(dfs_order)}")
    info("sababi: A -> B -> D (tugadi, orqaga) -> E -> F -> C")

    print(f"\n   {BOLD}A dan har bir tugungacha masofa (BFS hisoblagan):{RESET}")
    for node in "ABCDEF":
        d = dist.get(node, -1)
        bar = "·" * d if d >= 0 else "?"
        print(f"      {YELLOW}{node}{RESET}: {GREEN}{d}{RESET} qadam  {bar}")

    info("")
    info("Xulosa: BFS eng qisqa yo'lni topadi, DFS esa shart emas.")


# ══════════════════════════════════════════════════════════════════
#  2. IJTIMOIY TARMOQ  (BFS)  — do'st tavsiyasi va tanish zanjiri
# ══════════════════════════════════════════════════════════════════

def build_social_graph() -> Graph:
    """Ijtimoiy tarmoq: tugun = odam, qirra = do'stlik."""
    return {
        "Ali":     ["Bekzod", "Dilnoza", "Kamola"],
        "Bekzod":  ["Ali", "Dilnoza", "Farrux"],
        "Dilnoza": ["Ali", "Bekzod", "Gulnora", "Zuhra"],
        "Kamola":  ["Ali", "Gulnora"],
        "Farrux":  ["Bekzod", "Zuhra", "Jasur"],
        "Gulnora": ["Dilnoza", "Kamola", "Jasur"],
        "Zuhra":   ["Dilnoza", "Farrux", "Malika"],
        "Jasur":   ["Farrux", "Gulnora", "Malika"],
        "Malika":  ["Zuhra", "Jasur"],
    }


def mutual_friends(graph: Graph, a: str, b: str) -> List[str]:
    """Ikki odamning umumiy do'stlari — tavsiyani reytinglash uchun."""
    return sorted(set(graph[a]) & set(graph[b]))


def demo_social_network() -> None:
    section(2, "IJTIMOIY TARMOQ (BFS): do'st tavsiyasi")

    graph = build_social_graph()
    user = "Ali"

    order, parent, dist = bfs(graph, user)

    layers: Dict[int, List[str]] = {}
    for person, d in dist.items():
        layers.setdefault(d, []).append(person)

    print(f"\n   {BOLD}{user}{RESET} uchun BFS qatlamlari:")
    for d in sorted(layers):
        if d == 0:
            continue
        people = ", ".join(sorted(layers[d]))
        if d == 1:
            label = f"{GREEN}do'stlar{RESET}"
        elif d == 2:
            label = f"{CYAN}do'stning do'sti  <- TAVSIYA{RESET}"
        else:
            label = f"{MAGENTA}{d}-qatlam{RESET}"
        print(f"      {d}-qatlam: {YELLOW}{people}{RESET}   ({label})")

    current_friends = set(graph[user])
    suggestions = [
        p for p, d in dist.items()
        if d == 2 and p not in current_friends
    ]
    suggestions.sort(key=lambda p: (-len(mutual_friends(graph, user, p)), p))

    print(f"\n   {BOLD}🎯 AI tavsiya reytingi (umumiy do'stlar soni bo'yicha):{RESET}")
    for i, person in enumerate(suggestions, 1):
        common = mutual_friends(graph, user, person)
        stars = "★" * len(common) + "☆" * (3 - min(len(common), 3))
        print(f"      {i}. {YELLOW}{person}{RESET}  {GREEN}{stars}{RESET}  "
              f"umumiy do'st: {', '.join(common)}")

    # Eng qisqa tanish zanjiri — BFS ning asosiy kuchi
    target = "Malika"
    path = reconstruct_path(parent, target)

    print(f"\n   {BOLD}🔗 {user} dan {target} gacha eng qisqa zanjir:{RESET}")
    if path:
        chain = f" {DIM}->{RESET} ".join(f"{YELLOW}{p}{RESET}" for p in path)
        print(f"      {chain}")
        ok(f"uzunligi: {len(path) - 1} qadam "
           f"(DFS buni topa olmasligi mumkin!)")

    info("")
    info("Bu — LinkedIn'dagi '2nd degree connection' va Facebook'ning")
    info("'tanish bo'lishingiz mumkin' tavsiyasi qanday ishlashining siri.")


# ══════════════════════════════════════════════════════════════════
#  3. LABIRINT: DFS yaratadi, BFS eng qisqa yo'lni topadi
# ══════════════════════════════════════════════════════════════════

Cell = Tuple[int, int]


def generate_maze(width: int, height: int, seed: Optional[int] = None
                  ) -> Tuple[List[List[str]], Cell, Cell, int]:
    """
    Randomize qilingan DFS (recursive backtracker) bilan labirint yaratadi.

    Diqqat: DFS nafaqat labirintni YECHADI, balki uni YARATADI ham!
    """
    rng = random.Random(seed)
    if seed is None:
        seed = rng.randrange(100000)
        rng = random.Random(seed)

    if width % 2 == 0:
        width += 1
    if height % 2 == 0:
        height += 1

    grid = [["#" for _ in range(width)] for _ in range(height)]

    start: Cell = (1, 1)
    goal: Cell = (width - 2, height - 2)
    grid[start[1]][start[0]] = "."

    stack: List[Cell] = [start]                 # ◄── DFS stack
    while stack:
        x, y = stack[-1]
        candidates = []
        for dx, dy in ((2, 0), (-2, 0), (0, 2), (0, -2)):
            nx, ny = x + dx, y + dy
            if 1 <= nx <= width - 2 and 1 <= ny <= height - 2 and grid[ny][nx] == "#":
                candidates.append((nx, ny, dx, dy))

        if candidates:
            nx, ny, dx, dy = rng.choice(candidates)
            grid[y + dy // 2][x + dx // 2] = "."     # devorni buzamiz
            grid[ny][nx] = "."                       # yangi katakni ochamiz
            stack.append((nx, ny))                   # chuqurga ketamiz
        else:
            stack.pop()                              # orqaga qaytamiz (backtrack)

    # ── "Braid" qadami: ba'zi devorlarni buzib, labirintga halqalar qo'shamiz ──
    # Sabab: mukammal labirintda ikki katak orasida yo'l YAGONA bo'ladi, shunda
    # BFS ham, DFS ham bir xil yo'lni topadi. Halqalar qo'shsak, BFS qisqaroq
    # yo'lni topa oladi — farq yaqqol ko'rinadi.
    for _ in range(width * height):
        x = rng.randrange(1, width - 1)
        y = rng.randrange(1, height - 1)
        if grid[y][x] != "#":
            continue
        gorizontal = grid[y][x - 1] == "." and grid[y][x + 1] == "."
        vertikal = grid[y - 1][x] == "." and grid[y + 1][x] == "."
        if gorizontal != vertikal:                   # faqat mantiqli devorni buzamiz
            grid[y][x] = "."

    return grid, start, goal, seed


def bfs_grid(grid: List[List[str]], start: Cell, goal: Cell
             ) -> Tuple[Optional[List[Cell]], int]:
    """Labirintda ENG QISQA yo'lni topadi. Qaytaradi: (yo'l, ko'rilgan kataklar)."""
    h, w = len(grid), len(grid[0])
    parent: Dict[Cell, Optional[Cell]] = {start: None}
    queue = deque([start])

    while queue:
        cur = queue.popleft()
        if cur == goal:
            break
        x, y = cur
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nb = (x + dx, y + dy)
            nx, ny = nb
            if 0 <= nx < w and 0 <= ny < h and grid[ny][nx] != "#" and nb not in parent:
                parent[nb] = cur
                queue.append(nb)

    if goal not in parent:
        return None, len(parent)

    path: List[Cell] = []
    node: Optional[Cell] = goal
    while node is not None:
        path.append(node)
        node = parent[node]
    return path[::-1], len(parent)


def dfs_grid(grid: List[List[str]], start: Cell, goal: Cell
             ) -> Tuple[Optional[List[Cell]], int]:
    """Labirintda BIRORTA yo'lni topadi (eng qisqasi EMAS!)."""
    h, w = len(grid), len(grid[0])
    parent: Dict[Cell, Optional[Cell]] = {start: None}
    visited: Set[Cell] = set()
    stack = [start]

    while stack:
        cur = stack.pop()
        if cur in visited:
            continue
        visited.add(cur)
        if cur == goal:
            break
        x, y = cur
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nb = (x + dx, y + dy)
            nx, ny = nb
            if 0 <= nx < w and 0 <= ny < h and grid[ny][nx] != "#" and nb not in visited:
                if nb not in parent:
                    parent[nb] = cur
                stack.append(nb)

    if goal not in parent:
        return None, len(visited)

    path: List[Cell] = []
    node: Optional[Cell] = goal
    while node is not None:
        path.append(node)
        node = parent[node]
    return path[::-1], len(visited)


def render_maze(grid: List[List[str]], path: Optional[List[Cell]],
                start: Cell, goal: Cell) -> str:
    """Labirintni terminal uchun chiroyli ko'rinishga keltiradi."""
    on_path: Set[Cell] = set(path) if path else set()
    lines: List[str] = []

    for y, row in enumerate(grid):
        chunks: List[str] = []
        for x, ch in enumerate(row):
            pos = (x, y)
            if pos == start:
                chunks.append(f"{GREEN}S{RESET}")
            elif pos == goal:
                chunks.append(f"{MAGENTA}E{RESET}")
            elif pos in on_path:
                chunks.append(f"{YELLOW}•{RESET}")
            elif ch == "#":
                chunks.append(f"{BLUE}█{RESET}")
            else:
                chunks.append(" ")
        lines.append("   " + "".join(chunks))

    return "\n".join(lines)


def demo_maze() -> None:
    section(3, "LABIRINT: DFS yaratadi, BFS yechadi")

    grid, start, goal, seed = generate_maze(31, 15)
    info(f"labirint seed = {seed}  (kodda o'zgartirsangiz, boshqa labirint chiqadi)")

    t0 = time.perf_counter()
    bfs_path, bfs_seen = bfs_grid(grid, start, goal)
    bfs_time = time.perf_counter() - t0

    t0 = time.perf_counter()
    dfs_path, dfs_seen = dfs_grid(grid, start, goal)
    dfs_time = time.perf_counter() - t0

    print(f"\n   {BOLD}{GREEN}BFS — eng qisqa yo'l{RESET} "
          f"{DIM}(S = start, E = end){RESET}")
    print(render_maze(grid, bfs_path, start, goal))
    if bfs_path:
        ok(f"yo'l uzunligi: {BOLD}{len(bfs_path)}{RESET} katak | "
           f"ko'rilgan katak: {bfs_seen} | vaqt: {bfs_time*1000:.2f} ms")

    print(f"\n   {BOLD}{RED}DFS — birinchi topilgan yo'l (qisqa EMAS!){RESET}")
    print(render_maze(grid, dfs_path, start, goal))
    if dfs_path:
        ok(f"yo'l uzunligi: {BOLD}{len(dfs_path)}{RESET} katak | "
           f"ko'rilgan katak: {dfs_seen} | vaqt: {dfs_time*1000:.2f} ms")

    if bfs_path and dfs_path:
        extra = len(dfs_path) - len(bfs_path)
        print(f"\n   {BOLD}Taqqoslash:{RESET}")
        print(f"      BFS yo'li : {GREEN}{len(bfs_path):>4}{RESET} katak")
        print(f"      DFS yo'li : {RED}{len(dfs_path):>4}{RESET} katak")
        info(f"DFS yo'li {extra} katak uzunroq — bu uning 'birinchi topilgani' "
             f"ekanini isbotlaydi.")


# ══════════════════════════════════════════════════════════════════
#  4. 8-PUZZLE (BFS) — AI state-space search
# ══════════════════════════════════════════════════════════════════

State = Tuple[int, ...]
GOAL_8: State = (1, 2, 3, 4, 5, 6, 7, 8, 0)      # 0 = bo'sh katak


def neighbors_8(state: State) -> List[State]:
    """Bir surishdan keyin hosil bo'ladigan barcha holatlar."""
    idx = state.index(0)
    r, c = divmod(idx, 3)
    result: List[State] = []

    for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        nr, nc = r + dr, c + dc
        if 0 <= nr < 3 and 0 <= nc < 3:
            ni = nr * 3 + nc
            board = list(state)
            board[idx], board[ni] = board[ni], board[idx]
            result.append(tuple(board))

    return result


def scramble_8(depth: int, seed: int = 7) -> State:
    """Maqsad holatdan `depth` marta tasodifiy surib, yechiladigan holat yasaydi."""
    rng = random.Random(seed)
    state = GOAL_8
    previous: Optional[State] = None

    for _ in range(depth):
        options = [s for s in neighbors_8(state) if s != previous]
        previous = state
        state = rng.choice(options)

    return state


def bfs_8puzzle(start: State, goal: State = GOAL_8, limit: int = 400000
                ) -> Tuple[Optional[List[State]], int]:
    """
    AI state-space search: BFS eng kam surishli (optimal) yechimni topadi.

    Bu — 'uninformed search' ning eng sof ko'rinishi.
    """
    if start == goal:
        return [start], 1

    parent: Dict[State, Optional[State]] = {start: None}
    queue = deque([start])
    explored = 1

    while queue:
        state = queue.popleft()
        for nb in neighbors_8(state):
            if nb in parent:
                continue
            parent[nb] = state
            explored += 1

            if nb == goal:
                path: List[State] = []
                node: Optional[State] = goal
                while node is not None:
                    path.append(node)
                    node = parent[node]
                return path[::-1], explored

            if explored > limit:
                return None, explored

            queue.append(nb)

    return None, explored


def render_8(state: State, indent: str = "") -> List[str]:
    """8-puzzle taxtasini chiroyli ramkada chizadi."""
    lines = ["┌───┬───┬───┐"]
    for r in range(3):
        cells = []
        for c in range(3):
            v = state[r * 3 + c]
            cells.append("   " if v == 0 else f" {v} ")
        lines.append("│" + "│".join(cells) + "│")
        if r < 2:
            lines.append("├───┼───┼───┤")
    lines.append("└───┴───┴───┘")
    return [indent + ln for ln in lines]


def move_label(a: State, b: State) -> str:
    """Bo'sh katak qaysi tomonga surilganini aytadi."""
    ia, ib = a.index(0), b.index(0)
    ra, ca = divmod(ia, 3)
    rb, cb = divmod(ib, 3)
    return {
        (0, 1): "→ o'ng",
        (0, -1): "← chap",
        (1, 0): "↓ past",
        (-1, 0): "↑ tepa",
    }[(rb - ra, cb - ca)]


def print_frames(states: Sequence[State], per_row: int = 4) -> None:
    """Bir nechta taxtani yonma-yon chiqaradi."""
    for i in range(0, len(states), per_row):
        chunk = states[i:i + per_row]
        frames = [render_8(s) for s in chunk]

        labels = []
        for j in range(len(chunk)):
            labels.append(f"{DIM}{i + j}-qadam{RESET}".center(21))
        print("   " + "   ".join(labels))

        for line_idx in range(len(frames[0])):
            print("   " + "   ".join(f[line_idx] for f in frames))
        print()


def demo_8puzzle() -> None:
    section(4, "8-PUZZLE (BFS): AI state-space search")

    start = scramble_8(depth=12, seed=7)
    info("Bu — sun'iy intellektdagi 'state-space search' ning eng sof misoli.")
    info("Agent boshlang'ich holatdan maqsad holatga yo'l qidiradi.")
    print()

    t0 = time.perf_counter()
    path, explored = bfs_8puzzle(start)
    elapsed = time.perf_counter() - t0

    print(f"   {BOLD}Boshlang'ich holat:{RESET}")
    print("\n".join("   " + ln for ln in render_8(start)))

    if not path:
        print(f"   {RED}Yechim topilmadi!{RESET}")
        return

    print(f"\n   {BOLD}Maqsad holat:{RESET}")
    print("\n".join("   " + ln for ln in render_8(GOAL_8)))

    moves = [move_label(path[i], path[i + 1]) for i in range(len(path) - 1)]
    print(f"\n   {BOLD}Yechim: {GREEN}{len(path) - 1} surish{RESET} "
          f"(BFS optimal ekanini kafolatlaydi)")
    print(f"   {BOLD}Harakatlar:{RESET} " + "  ".join(
        f"{YELLOW}{m}{RESET}" for m in moves))

    print(f"\n   {BOLD}Yechim qadamma-qadam:{RESET}\n")
    print_frames(path)

    ok(f"tekshirilgan holatlar: {BOLD}{explored}{RESET}")
    ok(f"vaqt: {BOLD}{elapsed*1000:.1f} ms{RESET}")
    info("")
    info("Nega BFS? Chunki har bir surishning 'narxi' teng (1 qadam).")
    info("BFS birinchi marta maqsadga yetganda — bu ENG KAM surishli yechim.")


# ══════════════════════════════════════════════════════════════════
#  5. KURS PREREQUISITE (DFS) — topological sort + sikl aniqlash
# ══════════════════════════════════════════════════════════════════

COURSES: Dict[str, List[str]] = {
    "Python asoslari": [],
    "Diskret matematika": [],
    "Chiziqli algebra": [],
    "Ehtimollik va statistika": [],
    "Ma'lumotlar tuzilmasi va algoritmlar": ["Python asoslari", "Diskret matematika"],
    "Ma'lumotlar bazasi (SQL)": ["Python asoslari"],
    "Machine Learning asoslari": [
        "Ma'lumotlar tuzilmasi va algoritmlar",
        "Chiziqli algebra",
        "Ehtimollik va statistika",
    ],
    "Deep Learning (PyTorch)": ["Machine Learning asoslari"],
    "NLP va LLM": ["Deep Learning (PyTorch)"],
    "Computer Vision": ["Deep Learning (PyTorch)"],
    "MLOps va Deploy": ["Machine Learning asoslari", "Ma'lumotlar bazasi (SQL)"],
    "AI loyiha (bitiruv)": ["NLP va LLM", "Computer Vision", "MLOps va Deploy"],
}


def build_prereq_graph(courses: Dict[str, List[str]]) -> Graph:
    """Qirra: prerequisite ──> keyingi kurs  (ya'ni 'avval u, keyin bu')."""
    graph: Graph = {name: [] for name in courses}
    for course, prereqs in courses.items():
        for p in prereqs:
            graph[p].append(course)
    return graph


def dfs_toposort(graph: Graph) -> Tuple[Optional[List[str]], Optional[List[str]]]:
    """
    DFS asosida TOPOLOGICAL SORT + SIKL aniqlash (3 rang usuli).

    Ranglar:  OQ = ko'rilmagan,  KULRANG = hozir ishlanmoqda,  QORA = tugatilgan.
    Agar KULRANG tugunga yana urilsak  ->  sikl bor (aylanma bog'liqlik).
    """
    WHITE, GRAY, BLACK = 0, 1, 2
    color: Dict[str, int] = {n: WHITE for n in graph}
    order: List[str] = []
    cycle_path: List[str] = []

    def visit(node: str, stack: List[str]) -> bool:
        color[node] = GRAY
        stack.append(node)

        for nb in graph.get(node, []):
            if color[nb] == GRAY:
                start_idx = stack.index(nb)
                cycle_path.extend(stack[start_idx:] + [nb])
                return True
            if color[nb] == WHITE and visit(nb, stack):
                return True

        stack.pop()
        color[node] = BLACK
        order.append(node)          # tugatilish vaqti bo'yicha
        return False

    for node in graph:
        if color[node] == WHITE:
            if visit(node, []):
                return None, cycle_path

    return order[::-1], None        # teskari aylantiramiz


def demo_toposort() -> None:
    section(5, "KURS PREREQUISITE (DFS): topological sort")

    graph = build_prereq_graph(COURSES)

    print(f"\n   {BOLD}PDP AI yo'nalishi kurslari va ularning shartlari:{RESET}")
    for course, prereqs in COURSES.items():
        if prereqs:
            print(f"      {YELLOW}{course}{RESET}  {DIM}<- {', '.join(prereqs)}{RESET}")
        else:
            print(f"      {YELLOW}{course}{RESET}  {DIM}(shartsiz){RESET}")

    order, cycle = dfs_toposort(graph)

    if cycle:
        print(f"\n   {RED}⚠ SIKL topildi: {' -> '.join(cycle)}{RESET}")
        return

    print(f"\n   {BOLD}{GREEN}✔ To'g'ri o'qish tartibi (DFS topological sort):{RESET}")
    for i, course in enumerate(order, 1):
        prereqs = COURSES[course]
        note = f"{DIM}<- {', '.join(prereqs)}{RESET}" if prereqs else ""
        print(f"      {BOLD}{i:>2}.{RESET} {YELLOW}{course}{RESET} {note}")

    # Har bir kurs qaysi semestrga tushishini taxmin qilamiz
    level: Dict[str, int] = {}
    for course in order:
        prereqs = COURSES[course]
        level[course] = 0 if not prereqs else 1 + max(level[p] for p in prereqs)

    print(f"\n   {BOLD}Semestrlar bo'yicha guruhlash:{RESET}")
    max_level = max(level.values())
    for lvl in range(max_level + 1):
        group = [c for c in order if level[c] == lvl]
        names = ", ".join(group)
        print(f"      {CYAN}{lvl + 1}-semestr:{RESET} {names}")

    # Xato holat: siklni ataylab yaratamiz
    print(f"\n   {BOLD}Sikl aniqlash testi:{RESET}")
    bad = dict(COURSES)
    bad["Python asoslari"] = ["AI loyiha (bitiruv)"]     # aylanma bog'liqlik!
    _, bad_cycle = dfs_toposort(build_prereq_graph(bad))
    if bad_cycle:
        path = " -> ".join(bad_cycle)
        print(f"      {RED}✘ Aylanma bog'liqlik topildi: {path}{RESET}")
        info("Aynan shu narsa npm'dagi 'circular dependency' xatosi.")

    info("")
    info("Bu usul npm/pip paketlarni o'rnatishda, Excel formulalarni")
    info("qayta hisoblashda va loyiha vazifalarini tartiblashda ishlatiladi.")


# ══════════════════════════════════════════════════════════════════
#  YAKUNIY XULOSA
# ══════════════════════════════════════════════════════════════════

def summary() -> None:
    section(6, "YAKUNIY XULOSA")

    rows = [
        ("Eng qisqa yo'l (GPS, tanish zanjiri)", "BFS", "masofa teng bo'lganda optimal"),
        ("Do'st tavsiyasi (LinkedIn, Facebook)", "BFS", "qatlamlar bo'yicha"),
        ("Web crawler (Google bot)", "BFS", "keng qamrov kerak"),
        ("8-puzzle / Rubik (optimal yechim)", "BFS", "state-space search"),
        ("Labirint yaratish", "DFS", "backtracking"),
        ("Labirint yechish (qisqaligi muhim emas)", "DFS", "kam xotira"),
        ("Kurs / paket tartibi (topological sort)", "DFS", "npm, pip, Excel"),
        ("Aylanma bog'liqlik (deadlock, circular dep)", "DFS", "3 rang usuli"),
        ("Sudoku / N-Queens (backtracking)", "DFS", "sinab ko'rish"),
        ("Kompilyator (AST traversal)", "DFS", "daraxt ichida"),
        ("Fayl tizimi (find, du, papka o'chirish)", "DFS", "rekursiv aylanish"),
        ("Kuchli bog'langan komponentlar (SCC)", "DFS", "Tarjan, Kosaraju"),
    ]

    print()
    print(f"   {BOLD}{'MASALA':<44}{'ALGORITM':<10}{'SABAB'}{RESET}")
    print(f"   {DIM}{'─'*44}{'─'*10}{'─'*28}{RESET}")
    for task, algo, why in rows:
        color = GREEN if algo == "BFS" else MAGENTA
        print(f"   {task:<44}{color}{algo:<10}{RESET}{DIM}{why}{RESET}")

    print()
    box = "─" * 58
    print(f"   {BOLD}{CYAN}┌{box}┐{RESET}")
    for line in ("BFS = 'eng yaqin/qisqa narsani top'",
                 "DFS = 'hammasini tekshir, tartibla, siklni top'"):
        print(f"   {BOLD}{CYAN}│{RESET}  {line:<56}{BOLD}{CYAN}│{RESET}")
    print(f"   {BOLD}{CYAN}└{box}┘{RESET}")
    print()
    print(f"   {BOLD}AI nuqtai nazaridan:{RESET} ikkalasi ham "
          f"{YELLOW}UNINFORMED SEARCH{RESET} — taxminsiz qidiruv.")
    print(f"   Keyingi qadam: {BOLD}A*{RESET} = BFS + evristika (Manhattan distance).")
    print(f"   Aynan shu 8-puzzle'da A* BFS'dan "
          f"{BOLD}10-100x{RESET} tez ishlaydi. 🚀")
    print()


def main() -> None:
    title1 = "BFS va DFS - AI sohasidagi amaliy qo'llanmalar".center(66)
    title2 = "Uy vazifasi: Where BFS and DFS are used in real life".center(66)

    print()
    print(f"{BOLD}{CYAN}╔{'═'*66}╗{RESET}")
    print(f"{BOLD}{CYAN}║{title1}║{RESET}")
    print(f"{BOLD}{CYAN}║{title2}║{RESET}")
    print(f"{BOLD}{CYAN}╚{'═'*66}╝{RESET}")

    demo_basic_graph()
    demo_social_network()
    demo_maze()
    demo_8puzzle()
    demo_toposort()
    summary()

    print(f"   {DIM}Dastur tugadi. Kodni o'zgartirib tajriba qiling!{RESET}")
    print(f"   {DIM}Masalan: 'generate_maze(41, 21)' yoki 'scramble_8(depth=16)'.{RESET}")
    print()


if __name__ == "__main__":
    main()

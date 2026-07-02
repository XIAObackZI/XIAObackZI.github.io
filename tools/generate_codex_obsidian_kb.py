import json
import re
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path


CODEX_HOME = Path(r"C:\Users\AAA\.codex")
SESSION_INDEX = CODEX_HOME / "session_index.jsonl"
SESSIONS_ROOT = CODEX_HOME / "sessions"
VAULT_ROOT = Path(r"D:\AAA\Desktop\codex_file\Obsidian\my")
KB_ROOT = VAULT_ROOT / "Codex 历史知识库"


CATEGORY_RULES = [
    ("前端与界面", ["前端", "页面", "首页", "profile", "ui", "ux", "设计", "组件", "react", "vite", "css", "html", "网站"]),
    ("后端与接口", ["后端", "接口", "api", "数据库", "服务", "模型接口", "清洗", "backend", "sqlite", "mysql"]),
    ("调试与修复", ["修复", "报错", "bug", "问题", "检查", "排错", "失败", "状态", "原因"]),
    ("文档与论文", ["文档", "论文", "报告", "引用", "格式", "word", "pdf", "开题"]),
    ("项目理解", ["了解", "梳理", "阅读", "代码", "背景", "进度"]),
    ("自动化与工具", ["脚本", "自动化", "工具", "git", "github", "部署", "配置"]),
]


METHOD_NOTES = [
    {
        "file": "开发工作流总览.md",
        "title": "开发工作流总览",
        "tags": ["流程", "开发方法", "索引"],
        "body": """# 开发工作流总览

这份知识库把 Codex 历史对话整理为开发流程，而不是项目归档。推荐主线是：

1. 先澄清目标、约束、验收标准。
2. 读取现有代码、文档和配置，避免凭空假设。
3. 拆成小任务，只改和目标直接相关的部分。
4. 优先用测试、运行命令、截图或文件检查验证结果。
5. 把可复用的判断沉淀成方法卡片，把具体会话保留为案例。

相关方法：[[需求澄清与范围控制]]、[[调试闭环]]、[[TDD 与验证]]、[[代码审查与 PR]]、[[Obsidian 知识库维护规则]]
""",
    },
    {
        "file": "需求澄清与范围控制.md",
        "title": "需求澄清与范围控制",
        "tags": ["需求", "范围", "流程"],
        "body": """# 需求澄清与范围控制

主流做法不是一上来复制项目或堆功能，而是先把目标变成可执行边界：

- 明确用户真正要的产物：页面、脚本、修复、文档、配置还是分析结论。
- 区分必须完成、可以顺手改善、暂时不碰的范围。
- 对不稳定信息使用联网或本地事实核验。
- 对多步骤任务先形成短计划，再边做边更新。
- 对设计类任务先确定受众、使用场景、视觉约束和成功标准。

常用输出模板：

```text
目标：
约束：
不做：
验收：
风险：
下一步：
```

对应会话可在 [[按主题索引 - 项目理解]] 和 [[按主题索引 - 前端与界面]] 中查看。
""",
    },
    {
        "file": "调试闭环.md",
        "title": "调试闭环",
        "tags": ["调试", "排错", "验证"],
        "body": """# 调试闭环

主流调试流程应当是证据驱动，而不是猜测驱动：

1. 复现问题，记录命令、输入、错误和环境。
2. 缩小范围，确认是配置、依赖、数据、代码路径还是外部服务。
3. 形成一个假设，只改最小必要内容。
4. 运行同一个复现步骤验证。
5. 补充回归检查，避免只修了表面现象。

适合沉淀的内容：

- 错误现象和触发条件。
- 根因判断依据。
- 最小修复动作。
- 验证命令和结果。
- 下次遇到同类问题的检查顺序。
""",
    },
    {
        "file": "TDD 与验证.md",
        "title": "TDD 与验证",
        "tags": ["测试", "TDD", "质量"],
        "body": """# TDD 与验证

对功能和修复，推荐把“验证方式”前置。不是每次都要大规模测试，但每次都要知道如何证明结果有效。

- 小修复：运行针对性命令、单测或静态检查。
- 共享逻辑：补充回归测试。
- 前端 UI：用浏览器截图、响应式视口和控制台检查。
- 数据脚本：先小样本试跑，再全量处理。
- 文档或排版：渲染成目标格式后目视检查。

验证记录应该写进会话摘要，便于以后复用。
""",
    },
    {
        "file": "代码审查与 PR.md",
        "title": "代码审查与 PR",
        "tags": ["代码审查", "PR", "质量"],
        "body": """# 代码审查与 PR

代码审查的核心是发现风险，而不是复述改动。主流协作平台会把 PR review 作为提升质量和共享知识的流程：评论、批准、请求修改都应围绕具体变更。

审查优先级：

- 行为回归、数据损坏、安全问题。
- 缺失测试或验证不足。
- 边界条件、异常处理、并发和状态一致性。
- 可维护性问题，尤其是过度抽象或重复逻辑。

推荐输出顺序：

1. 问题列表，按严重程度排序。
2. 证据位置和影响说明。
3. 开放问题。
4. 简短变更总结。
""",
    },
    {
        "file": "前端设计与实现.md",
        "title": "前端设计与实现",
        "tags": ["前端", "UI", "设计"],
        "body": """# 前端设计与实现

前端类会话应沉淀为“界面决策”和“实现流程”，而不是截图或代码堆积。

推荐流程：

- 先识别产品类型：工具、博客、作品集、后台、游戏、营销页。
- 让第一屏直接承载核心使用体验，而不是空泛介绍。
- 遵循现有设计系统；没有系统时先建立颜色、字体、间距和组件规则。
- 控件使用符合习惯的形式：图标按钮、开关、分段控件、菜单、标签页等。
- 完成后用桌面和移动视口检查文本溢出、遮挡、空白和交互状态。

会话摘要里的“可复用流程”会优先提取这些设计判断。
""",
    },
    {
        "file": "Obsidian 知识库维护规则.md",
        "title": "Obsidian 知识库维护规则",
        "tags": ["Obsidian", "知识库", "维护"],
        "body": """# Obsidian 知识库维护规则

本库采用主流个人知识管理组合：

- PARA：把内容分成项目、领域、资源、归档；本库更偏“资源”和“领域”，不保存项目本体。
- Zettelkasten：把长期有用的经验拆成可链接的原子笔记。
- Obsidian 链接：使用 `[[内部链接]]` 连接方法、主题和会话。
- Obsidian Properties：用 YAML frontmatter 记录 tags、source、date、category。

更新原则：

- 会话摘要保留证据和上下文。
- 方法卡片提炼跨项目复用的做法。
- 主题索引用来导航，不承载长内容。
- 不复制项目代码、目录树、依赖包或生成物。
""",
    },
    {
        "file": "主流方法来源.md",
        "title": "主流方法来源",
        "tags": ["来源", "方法", "主流实践"],
        "body": """# 主流方法来源

本库不是项目归档，而是把 Codex 历史对话整理成可复用的开发流程。采用的方法来自这些主流实践：

- Obsidian 官方 Help：使用 Properties、tags、内部链接和文件链接关系组织笔记。
- PARA：用 Projects、Areas、Resources、Archives 区分短期项目、长期领域、资源材料和归档内容；本库定位为开发方法资源和长期能力领域。
- Zettelkasten：把临时会话材料提炼成长期可用的原子笔记，并通过链接形成上下文。
- GitHub Pull Request Review：用评论、批准、请求修改、行级建议和审查状态支持协作式质量控制。

实践到本库时的规则：

- 会话摘要只保留目标、处理流程、验证方式、风险和可复用经验。
- 方法库承载长期有效的开发套路。
- 项目名、路径和源码不作为知识库主体。
- 需要回溯时只用会话 ID 定位原始记录。

来源链接：

- https://obsidian.md/help/properties
- https://fortelabs.com/blog/para/
- https://zettelkasten.de/introduction/
- https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/reviewing-proposed-changes-in-a-pull-request
""",
    },
]


def read_jsonl(path):
    with path.open("r", encoding="utf-8", errors="ignore") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            try:
                yield json.loads(line)
            except json.JSONDecodeError:
                continue


def clean_text(value):
    value = re.sub(r"\[[^\]]+\]\(/[A-Za-z]:/[^)]+\)", "文件引用", value)
    value = re.sub(r"[A-Za-z]:[\\/][^\s，。；、)）]+", "本地路径", value)
    value = re.sub(r"<[^>]{1,80}>", " ", value)
    value = re.sub(r"\s+", " ", value).strip()
    return value


def text_from_content(content):
    if isinstance(content, str):
        return content
    parts = []
    if isinstance(content, list):
        for item in content:
            if isinstance(item, dict):
                text = item.get("text") or item.get("input_text")
                if text:
                    parts.append(text)
    return "\n".join(parts)


def safe_name(value, max_len=70):
    value = clean_text(value)
    value = re.sub(r'[<>:"/\\|?*\x00-\x1f]', "-", value)
    value = re.sub(r"[{}\\[\\]'\"`]+", "", value)
    value = re.sub(r"[-_]{2,}", "-", value)
    value = re.sub(r"\s+", " ", value).strip(" .-")
    return (value[:max_len].strip() or "未命名会话")


def load_index():
    rows = []
    if not SESSION_INDEX.exists():
        return rows
    for obj in read_jsonl(SESSION_INDEX):
        if obj.get("id"):
            rows.append(obj)
    return rows


def find_session_files():
    by_id = defaultdict(list)
    for path in SESSIONS_ROOT.rglob("*.jsonl"):
        match = re.search(r"([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})", path.name)
        if match:
            by_id[match.group(1)].append(path)
    return by_id


def session_messages(path):
    meta = {}
    messages = []
    for obj in read_jsonl(path):
        typ = obj.get("type")
        payload = obj.get("payload") or {}
        if typ == "session_meta":
            meta = payload
        if typ == "response_item" and payload.get("type") == "message":
            role = payload.get("role")
            if role not in {"user", "assistant"}:
                continue
            text = clean_text(text_from_content(payload.get("content")))
            if text:
                messages.append({"role": role, "text": text, "timestamp": obj.get("timestamp")})
    return meta, messages


def choose_category(title, messages):
    haystack = (title + " " + " ".join(m["text"][:300] for m in messages[:8])).lower()
    for category, keys in CATEGORY_RULES:
        if any(k.lower() in haystack for k in keys):
            return category
    return "综合流程"


def extract_goals(messages, limit=5):
    goals = []
    seen = set()
    for msg in messages:
        if msg["role"] == "user":
            text = normalize_user_goal(msg["text"])
            if not text:
                continue
            if text in seen:
                continue
            seen.add(text)
            goals.append(text[:260])
        if len(goals) >= limit:
            break
    return goals


def normalize_user_goal(text):
    raw = text.strip()
    if not raw:
        return ""
    skip_markers = [
        "AGENTS.md instructions",
        "<environment_context>",
        "The user interrupted",
        "You are Codex",
        "developer instructions",
    ]
    if any(marker in raw for marker in skip_markers):
        return ""
    if "My request for Codex:" in raw:
        raw = raw.split("My request for Codex:", 1)[1]
    raw = re.sub(r"# Files mentioned by the user:.*?## My request for Codex:", "", raw)
    raw = clean_text(raw)
    raw = re.sub(r"htt本地路径.*", "", raw).strip()
    raw = re.sub(r"\b\w+\.(ts|tsx|js|jsx|py|json|md):\d+.*", "", raw).strip()
    if re.fullmatch(r"(本地路径\s*)?powershell\s+\d{4}-\d{2}-\d{2}\s+Asia/Shanghai", raw):
        return ""
    if raw in {"powershell", "本地路径 powershell"}:
        return ""
    if raw in {"继续", "继续完成", "继续做"}:
        return ""
    goal_rules = [
        (["后端api接口", "项目开发文档", "多权限"], "基于接口文档和开发文档构建多权限前端，并保证界面简洁、动画流畅、前后端可连接。"),
        (["前后端", "登录", "404"], "排查前后端连接失败和登录接口 404 问题，修正代理、端口或 API 基础地址。"),
        (["移除所有后端", "前端"], "把混入后端能力的前端项目整理为可独立运行的纯前端实现。"),
        (["github", "profile"], "构建 GitHub 个人主页 profile README，区分展示内容、仓库配置和发布流程。"),
        (["论文", "引用", "格式"], "按论文模板修正文档格式、引用顺序、图注编号和最终呈现效果。"),
        (["审查", "commit"], "审查提交范围和风险，按问题、证据、影响和验证结果输出反馈。"),
        (["水印相机"], "围绕水印相机功能梳理需求、实现页面、补充契约测试并审查风险。"),
    ]
    lower = raw.lower()
    for keys, replacement in goal_rules:
        if all(k.lower() in lower for k in keys):
            return replacement
    return raw


def extract_assistant_patterns(messages, limit=6):
    patterns = []
    seen = set()
    for msg in messages:
        if msg["role"] != "assistant":
            continue
        for pattern in assistant_text_to_patterns(msg["text"]):
            if pattern not in seen:
                patterns.append(pattern)
                seen.add(pattern)
        if len(patterns) >= limit:
            break
    return patterns


def assistant_text_to_patterns(text):
    lowered = text.lower()
    result = []
    if any(k in text for k in ["我先", "先看", "读取", "扫描", "确认", "检查"]):
        result.append("先读取现有结构、配置和上下文，再决定改动范围。")
    if any(k in lowered for k in ["typecheck", "build", "test", "pytest", "npm", "验证", "测试", "跑 "]):
        result.append("用类型检查、构建、测试或运行命令验证结果。")
    if any(k in text for k in ["最小", "不会盲删", "只在", "收紧", "改成"]):
        result.append("控制改动范围，优先做最小必要修改。")
    if any(k in text for k in ["报错", "404", "失败", "根因", "不可达", "错误"]):
        result.append("从报错现象定位根因，再按同一入口复测。")
    if any(k in text for k in ["重启", "刷新", "重新", "再登录", "确认连通"]):
        result.append("改动后重新启动或复跑关键流程，确认用户可见结果。")
    if any(k in text for k in ["页面", "布局", "配色", "动画", "视觉", "移动", "桌面"]):
        result.append("前端实现后检查视觉层级、响应式布局和交互状态。")
    if any(k in text for k in ["文档", "README", "论文", "格式", "引用"]):
        result.append("文档类任务以目标模板和最终呈现格式为准进行校验。")
    if any(k in text for k in ["git", "commit", "pr", "审查", "review", "提交"]):
        result.append("提交或审查类任务按风险、证据、验证和后续动作组织。")
    return result


def infer_reusable_lessons(title, category, goals):
    joined = " ".join(goals)
    lessons = []
    if category == "调试与修复":
        lessons.extend(["先复现和定位，再做最小修复。", "修复后用同一入口重新验证，避免只凭代码阅读判断。"])
    elif category == "前端与界面":
        lessons.extend(["前端任务先确认使用场景和目标用户，再调整布局、组件和视觉层级。", "完成后检查桌面和移动端，重点看溢出、遮挡和交互状态。"])
    elif category == "文档与论文":
        lessons.extend(["文档类任务要以模板和目标格式为准，修改后需要渲染或抽样检查。", "格式问题适合记录规则、例外和验证方式。"])
    elif category == "后端与接口":
        lessons.extend(["接口和后端改动要先确认调用路径、数据契约和配置来源。", "数据处理脚本应先小样本验证，再扩大范围。"])
    elif category == "项目理解":
        lessons.extend(["接手项目先读结构、入口、配置和近期改动，再形成工作假设。", "理解型会话适合沉淀系统边界、模块职责和后续行动清单。"])
    else:
        lessons.extend(["把一次性任务抽象为可复用流程：目标、上下文、行动、验证、风险。"])
    if "github" in joined.lower() or "git" in joined.lower():
        lessons.append("涉及 GitHub 的任务应区分展示内容、仓库配置、提交和发布流程。")
    if "数据库" in joined or "数据" in joined:
        lessons.append("涉及数据时优先记录输入来源、转换规则、输出位置和可回滚策略。")
    return lessons


def frontmatter(**kwargs):
    lines = ["---"]
    for key, value in kwargs.items():
        if isinstance(value, list):
            lines.append(f"{key}:")
            for item in value:
                lines.append(f"  - {json.dumps(str(item), ensure_ascii=False)}")
        else:
            lines.append(f"{key}: {json.dumps(str(value), ensure_ascii=False)}")
    lines.append("---")
    return "\n".join(lines) + "\n\n"


def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")


def build():
    index_rows = load_index()
    files_by_id = find_session_files()
    KB_ROOT.mkdir(parents=True, exist_ok=True)

    session_notes = []
    used_files = set()
    for row in index_rows:
        sid = row["id"]
        paths = sorted(files_by_id.get(sid, []), key=lambda p: p.stat().st_mtime, reverse=True)
        if not paths:
            continue
        path = paths[0]
        used_files.add(path)
        meta, messages = session_messages(path)
        title = safe_name(row.get("thread_name") or sid)
        category = choose_category(title, messages)
        goals = extract_goals(messages)
        patterns = extract_assistant_patterns(messages)
        lessons = infer_reusable_lessons(title, category, goals)
        updated = row.get("updated_at", "")
        date = updated[:10] if updated else (meta.get("timestamp", "")[:10] or "未知日期")
        cwd_name = Path(meta.get("cwd", "")).name if meta.get("cwd") else "未知"
        filename = f"{date} - {safe_name(title, 52)}.md"
        note_link = filename[:-3]
        session_notes.append({
            "id": sid,
            "title": title,
            "date": date,
            "updated": updated,
            "category": category,
            "cwd_name": cwd_name,
            "file": filename,
            "link": note_link,
            "goals": goals,
            "lessons": lessons,
        })

        body = frontmatter(
            title=title,
            date=date,
            category=category,
            source="Codex local session jsonl",
            session_id=sid,
            tags=["codex", "会话摘要", category],
        )
        body += f"# {title}\n\n"
        body += f"- 日期：{date}\n"
        body += f"- 分类：[[按主题索引 - {category}]]\n"
        body += f"- 来源会话 ID：`{sid}`\n"
        body += f"- 工作区背景：`{cwd_name}`（仅用于识别上下文，不归档项目内容）\n\n"
        body += "## 用户目标\n\n"
        if goals:
            for goal in goals:
                body += f"- {goal}\n"
        else:
            body += "- 未能从会话中稳定抽取用户目标。\n"
        body += "\n## Codex 处理方式\n\n"
        if patterns:
            for pattern in patterns:
                body += f"- {pattern}\n"
        else:
            body += "- 该会话缺少可稳定抽取的助手处理片段。\n"
        body += "\n## 可复用流程\n\n"
        for lesson in lessons:
            body += f"- {lesson}\n"
        body += "\n## 连接\n\n"
        body += f"- [[开发工作流总览]]\n- [[按主题索引 - {category}]]\n"
        write(KB_ROOT / "03 会话摘要" / filename, body)

    for item in METHOD_NOTES:
        body = frontmatter(title=item["title"], tags=item["tags"], source="popular PKM and software engineering practice")
        body += item["body"].rstrip() + "\n"
        write(KB_ROOT / "01 方法库" / item["file"], body)

    by_category = defaultdict(list)
    by_month = defaultdict(list)
    for note in session_notes:
        by_category[note["category"]].append(note)
        by_month[note["date"][:7]].append(note)

    for category, notes in sorted(by_category.items()):
        body = frontmatter(title=f"按主题索引 - {category}", tags=["索引", "主题", category])
        body += f"# 按主题索引 - {category}\n\n"
        body += f"共 {len(notes)} 条会话摘要。\n\n"
        for note in sorted(notes, key=lambda n: n["date"]):
            body += f"- {note['date']} [[{note['link']}]]\n"
        write(KB_ROOT / "04 主题索引" / f"按主题索引 - {category}.md", body)

    for month, notes in sorted(by_month.items()):
        body = frontmatter(title=f"会话索引 - {month}", tags=["索引", "时间线"])
        body += f"# 会话索引 - {month}\n\n"
        for note in sorted(notes, key=lambda n: (n["date"], n["title"])):
            body += f"- {note['date']} `[{note['category']}]` [[{note['link']}]]\n"
        write(KB_ROOT / "02 会话索引" / f"{month}.md", body)

    category_counts = Counter(n["category"] for n in session_notes)
    home = frontmatter(
        title="Codex 历史知识库",
        tags=["首页", "codex", "知识库"],
        generated_at=datetime.now(timezone.utc).isoformat(),
    )
    home += "# Codex 历史知识库\n\n"
    home += "这个 vault 区域从本机 Codex 历史对话中提炼开发流程、方法和可复用经验，不归档项目源码或项目文件。\n\n"
    home += "## 快速入口\n\n"
    home += "- [[开发工作流总览]]\n"
    home += "- [[需求澄清与范围控制]]\n"
    home += "- [[调试闭环]]\n"
    home += "- [[TDD 与验证]]\n"
    home += "- [[代码审查与 PR]]\n"
    home += "- [[前端设计与实现]]\n"
    home += "- [[Obsidian 知识库维护规则]]\n\n"
    home += "## 主流方法依据\n\n"
    home += "- [[主流方法来源]]\n\n"
    home += "## 主题索引\n\n"
    for category, count in sorted(category_counts.items()):
        home += f"- [[按主题索引 - {category}]]：{count} 条\n"
    home += "\n## 时间索引\n\n"
    for month in sorted(by_month):
        home += f"- [[{month}]]\n"
    home += "\n## 方法来源\n\n"
    home += "- Obsidian：使用 Properties、tags 和 `[[内部链接]]` 组织笔记。\n"
    home += "- PARA：本库把 Codex 历史沉淀为资源和长期领域，而不是项目文件夹。\n"
    home += "- Zettelkasten：会话摘要是案例，方法库是长期可复用的原子笔记。\n"
    home += "- GitHub Pull Request Review：审查类知识按评论、批准、请求修改和具体建议组织。\n"
    write(KB_ROOT / "00 首页.md", home)

    source = frontmatter(title="来源与更新", tags=["来源", "更新记录"])
    source += "# 来源与更新\n\n"
    source += f"- 生成时间：{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n"
    source += f"- 索引会话数：{len(index_rows)}\n"
    source += f"- 已生成会话摘要：{len(session_notes)}\n"
    source += f"- 本地 JSONL 会话文件数：{len(list(SESSIONS_ROOT.rglob('*.jsonl')))}\n"
    source += "- 范围限制：只提炼开发流程和经验；不复制项目源码、项目目录、依赖包或大段原始日志。\n\n"
    source += "## 可复用更新流程\n\n"
    source += "1. 新增 Codex 会话后重新运行生成脚本。\n"
    source += "2. 先检查 `03 会话摘要` 是否出现重复或敏感片段。\n"
    source += "3. 把高频经验继续提炼到 `01 方法库`。\n"
    write(KB_ROOT / "99 来源与更新.md", source)

    return len(index_rows), len(session_notes), dict(category_counts)


if __name__ == "__main__":
    total, generated, counts = build()
    print(json.dumps({"indexed": total, "generated": generated, "categories": counts}, ensure_ascii=False, indent=2))

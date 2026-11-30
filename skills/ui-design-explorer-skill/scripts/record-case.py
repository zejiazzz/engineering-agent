#!/usr/bin/env python3
"""校验一条设计观察，并保存为可检索的 Markdown 案例卡。"""

from __future__ import annotations

import argparse
from datetime import date
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import sys
from tempfile import NamedTemporaryFile
from urllib.parse import urlsplit, urlunsplit


KIND_LABELS = {"case": "案例", "guideline": "官方指南", "demo": "示例", "analysis": "案例拆解"}
SEED_LIBRARY = Path(__file__).resolve().parents[1] / "knowledge" / "cases"
# 安装器会整体更新共享包；把新增卡片保存在用户目录，跨版本复用。
DEFAULT_LIBRARY = Path.home() / ".agent-harness-data" / "ui-design-explorer-skill" / "cases"


def required_text(case: dict, key: str, *, single_line: bool = False) -> str:
    value = case.get(key)
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"{key} 需要非空文本")
    value = value.strip()
    if single_line and len(value.splitlines()) != 1:
        raise ValueError(f"{key} 需要单行文本")
    return value


def source_address(source: str) -> tuple[str, str]:
    """返回用于去重的地址和用于文件名的主机名。"""
    address = urlsplit(source)
    if (
        re.search(r"[\s<>\\]", source)
        or address.scheme not in {"http", "https"}
        or not address.hostname
        or address.username is not None
        or address.password is not None
    ):
        raise ValueError("source_url 需要有效且不含凭据的 HTTP(S) 地址")
    host_and_port = address.netloc.lower()
    default_port = 80 if address.scheme == "http" else 443
    if address.port == default_port:
        host_and_port = host_and_port.rsplit(":", 1)[0]
    normalized = urlunsplit(address._replace(netloc=host_and_port, path=address.path.rstrip("/")))
    return normalized, address.hostname


def render_case(case: object) -> tuple[str, str]:
    """严格校验记录，返回稳定文件名和可直接阅读的卡片。"""
    if not isinstance(case, dict):
        raise ValueError("输入需要是单条 JSON 对象")
    title = required_text(case, "title", single_line=True)
    source = required_text(case, "source_url", single_line=True)
    locator = required_text(case, "locator", single_line=True)
    kind = required_text(case, "kind", single_line=True)
    if kind not in KIND_LABELS:
        raise ValueError(f"kind 可选值为 {', '.join(KIND_LABELS)}")
    observed_on = required_text(case, "observed_on", single_line=True)
    if date.fromisoformat(observed_on).isoformat() != observed_on:
        raise ValueError("observed_on 需要 YYYY-MM-DD 日期")
    tags = case.get("tags")
    if not isinstance(tags, list) or not tags or not all(
        isinstance(tag, str) and tag.strip() and len(tag.splitlines()) == 1 for tag in tags
    ):
        raise ValueError("tags 需要含有至少一个非空的单行主题")
    resource_ids = case.get("resource_ids", [])
    if not isinstance(resource_ids, list) or not all(
        type(item) is int and 1 <= item <= 100 for item in resource_ids
    ):
        raise ValueError("resource_ids 需要是 1 到 100 之间的原文编号数组")
    observation = required_text(case, "observation")
    application = required_text(case, "application")
    verification = required_text(case, "verification")

    normalized_url, hostname = source_address(source)
    normalized_locator = " ".join(locator.casefold().split())
    identity = sha256(f"{normalized_url}\n{normalized_locator}".encode()).hexdigest()[:16]
    slug = re.sub(r"[^a-z0-9.-]", "-", hostname)[:48]
    filename = f"{slug}-{identity}.md"
    related = "、".join(f"#{item}" for item in sorted(set(resource_ids)))
    fields = [
        f"# {title}",
        "",
        f"- 类型　{KIND_LABELS[kind]}",
        f"- 观察日期　{observed_on}",
        f"- 位置　{locator}",
        f"- 主题　{'、'.join(dict.fromkeys(tag.strip() for tag in tags))}",
    ]
    if related:
        fields.append(f"- 飞书资源　{related}")
    fields.extend([
        f"- [一手来源](<{source}>)",
        "",
        "## 观察",
        "",
        observation,
        "",
        "## 如何用于设计",
        "",
        application,
        "",
        "## 如何验证",
        "",
        verification,
        "",
    ])
    return filename, "\n".join(fields)


def store_once(destination: Path, contents: str) -> str:
    """先完整写出临时文件，再原子地发布，避免并发写入覆盖已有笔记。"""
    if destination.is_file():
        return "existing"
    destination.parent.mkdir(parents=True, exist_ok=True)
    with NamedTemporaryFile(mode="w", encoding="utf-8", dir=destination.parent, delete=False) as handle:
        temporary = Path(handle.name)
        try:
            handle.write(contents)
            handle.close()
            try:
                os.link(temporary, destination)
            except FileExistsError:
                if not destination.is_file():
                    raise
                return "existing"
        finally:
            temporary.unlink(missing_ok=True)
    return "created"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", required=True, metavar="JSON", help="JSON 文件路径，- 表示从标准输入读取")
    parser.add_argument("--library", type=Path, help="写入案例卡的目录，默认使用包外个人案例库")
    arguments = parser.parse_args()
    try:
        payload = sys.stdin.read() if arguments.input == "-" else Path(arguments.input).read_text(encoding="utf-8")
        filename, contents = render_case(json.loads(payload))
        destination = (arguments.library or DEFAULT_LIBRARY).resolve() / filename
        seed = SEED_LIBRARY / filename
        if arguments.library is None and not destination.exists() and seed.is_file():
            destination = seed
            status = "existing"
        else:
            status = store_once(destination, contents)
    except (ValueError, OSError) as error:
        print(f"无法保存案例卡：{error}", file=sys.stderr)
        return 1
    print(json.dumps({"status": status, "path": str(destination)}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())

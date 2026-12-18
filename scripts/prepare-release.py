#!/usr/bin/env python3
# mainの配布版を確定し、三環境が同じ版・同じコミットをビルドする。
import argparse
import json
import os
from pathlib import Path
import re
import subprocess
import tomllib

ROOT = Path(__file__).resolve().parents[1]
REPOSITORY = "sinsuirakv0/Kenkou-Battle-Cats-Simulator"
VERSION = r"(?:0|[1-9][0-9]*)\.(?:0|[1-9][0-9]*)\.(?:0|[1-9][0-9]*)"


def git(root, *args, check=True):
    result = subprocess.run(["git", *args], cwd=root, capture_output=True, text=True, encoding="utf-8")
    if check and result.returncode:
        raise RuntimeError(result.stderr.strip() or result.stdout.strip())
    return result.stdout.strip()


def version_key(value):
    if not re.fullmatch(VERSION, value):
        raise ValueError("バージョンはX.Y.Z形式で指定してください: " + value)
    return tuple(map(int, value.split(".")))


def current_version(root):
    return tomllib.loads((root / "Cargo.toml").read_text(encoding="utf-8-sig"))["workspace"]["package"]["version"]


def validate_mode(event, repository, ref, publish, requested):
    if event == "push":
        if repository != REPOSITORY or not re.fullmatch(r"refs/heads/ci/build-[^/]+", ref) or publish:
            raise ValueError("pushで許可されるのは公式のci/build-*ブランチのビルドのみです")
    elif event != "workflow_dispatch":
        raise ValueError("想定外のビルド起動方法です")
    if not publish:
        if requested:
            raise ValueError("versionだけでは公開できません。公開する場合はpublishをオンにしてください")
        return "ビルドのみ（採番・タグ作成・GitHub Releasesへの公開なし）"
    if repository != REPOSITORY:
        raise ValueError("公式リポジトリ以外では公開できません")
    if ref == "refs/heads/main":
        if requested:
            version_key(requested)
        return "公開（main、" + (requested or "自動採番") + "）"
    if not re.fullmatch("refs/tags/kbcs-v" + VERSION, ref) or requested:
        raise ValueError("公開はmain、またはversionが空の既存kbcs-vX.Y.Zタグに限定しています")
    return "公開（既存タグ " + ref.removeprefix("refs/tags/") + "）"


def select_version(current, tags, requested=""):
    current_key = version_key(current)
    versions = [tag.removeprefix("kbcs-v") for tag in tags if re.fullmatch("kbcs-v" + VERSION, tag)]
    latest = max(versions, key=version_key, default="0.0.0")
    latest_key = version_key(latest)
    if requested:
        if version_key(requested) < current_key or version_key(requested) <= latest_key:
            raise ValueError("指定版は現在の版以上、既存タグより新しい版にしてください")
        return requested, ("kbcs-v" + latest if versions else "")
    if current_key < latest_key:
        raise ValueError("Cargo.tomlが既存の配布版より古いため、自動採番を中止します")
    if current_key == latest_key:
        return f"{current_key[0]}.{current_key[1]}.{current_key[2] + 1}", "kbcs-v" + latest
    # Cargo.tomlで明示的に上げた版、または前回ビルド未完了の版を尊重する。
    return current, ("kbcs-v" + latest if versions else "")


def update_files(root, version, previous):
    manifest_path = root / "Cargo.toml"
    manifest = manifest_path.read_text(encoding="utf-8-sig")
    updated, count = re.subn(r'(?m)(^\[workspace\.package\]\s*\nversion\s*=\s*")[^"]+("\s*$)',
                             lambda m: m[1] + version + m[2], manifest, count=1)
    if count != 1:
        raise ValueError("workspace.package.versionを特定できません")
    manifest_path.write_text(updated, encoding="utf-8")
    members = tomllib.loads(updated)["workspace"]["members"]
    names = {tomllib.loads((root / member / "Cargo.toml").read_text(encoding="utf-8-sig"))["package"]["name"] for member in members}
    lock_path = root / "Cargo.lock"
    blocks = lock_path.read_text(encoding="utf-8").split("[[package]]")
    found = set()
    for index, block in enumerate(blocks[1:], 1):
        package = tomllib.loads("[[package]]" + block)["package"][0]
        if package["name"] in names:
            blocks[index], count = re.subn(r'(?m)^version = "[^"]+"$', f'version = "{version}"', block, count=1)
            if count != 1 or package["name"] in found:
                raise ValueError("workspaceのlockエントリーが重複または不正です")
            found.add(package["name"])
    if found != names:
        raise ValueError("workspaceのlockエントリーが不足しています")
    lock_path.write_text("[[package]]".join(blocks), encoding="utf-8")
    readme_path = root / "README.md"
    readme = readme_path.read_text(encoding="utf-8-sig")
    readme = re.sub(r"(?<=kbcs-v)" + VERSION, version, readme)
    readme = re.sub(r"(?<=KBCS-)" + VERSION, version, readme)
    readme = re.sub(r"(?<=インストールファイル（v)" + VERSION, version, readme)
    readme_path.write_text(readme, encoding="utf-8")
    notes = root / "docs/releases" / (version + ".md")
    if not notes.exists():
        tag = "kbcs-v" + version
        base = f"https://github.com/{REPOSITORY}"
        lines = [f"# Kenkou Battle Cats Simulator {version}", "", "テスト・ビルド・単独起動検査に成功した環境から順に公開します。", "",
                 "下の **Assets** から使用する端末のZIPを取得してください。", "",
                 "| 端末 | ファイル名の末尾 |", "| --- | --- |",
                 "| Windows | `windows-x64.zip` |", "| Mac・Mシリーズ | `macos-arm64.zip` |",
                 "| Mac・Intel | `macos-x64.zip` |", "",
                 "未掲載の環境はビルド中または失敗しています。前のリリースの対応ZIPを利用してください。アプリの更新確認も端末ごとに利用可能な最新版を選びます。"]
        lines += ["", f"[インストール手順]({base}/blob/{tag}/README.md)", "",
                  "ZIPのSHA-256とビルド情報JSONを添付し、全ソースはSource codeから取得できます。配布済みZIPは上書きしません。"]
        if previous:
            lines += ["", f"[前回からの変更]({base}/compare/{previous}...{tag})"]
        notes.parent.mkdir(parents=True, exist_ok=True)
        notes.write_text("\n".join(lines) + "\n", encoding="utf-8")


def prepare(root, requested="", source="", publish_branch=False, tag="", reuse_tag=True):
    source = source or git(root, "rev-parse", "HEAD")
    if git(root, "rev-parse", "HEAD") != source:
        raise ValueError("開始コミットがworkflowの対象と一致しません")
    current = current_version(root)
    if tag:
        if tag != "kbcs-v" + current:
            raise ValueError("タグとCargo.tomlのバージョンが一致しません")
        return {"commit": source, "version": current, "tag": tag, "publish": "true"}
    if not publish_branch:
        return {"commit": source, "version": current, "tag": "", "publish": "false"}
    if git(root, "status", "--porcelain"):
        raise ValueError("変更済みの作業ツリーでは配布版を準備できません")
    # 採番に必要なのは配布タグ名と指し先。解析資料を含む履歴全体は取得しない。
    listing = git(root, "ls-remote", "origin", "refs/heads/main", "refs/tags/kbcs-v*")
    refs = {name: sha for sha, name in (line.split() for line in listing.splitlines())}
    tip = refs.get("refs/heads/main")
    if not tip:
        raise ValueError("remote mainを確認できません")
    marker = "KBCS-Release-Source: " + source
    if tip != source:
        # 同じrunの再実行では、前回の自動コミットを再利用して採番を重ねない。
        shallow = git(root, "rev-parse", "--is-shallow-repository") == "true"
        git(root, "fetch", "--no-tags", *(["--depth=2", "--filter=blob:none"] if shallow else []),
            "origin", "refs/heads/main")
        if (git(root, "rev-parse", "FETCH_HEAD") != tip
                or git(root, "rev-list", "-1", "--parents", tip).split() != [tip, source]
                or marker not in git(root, "log", "-1", "--format=%B", tip).splitlines()):
            raise ValueError("mainが更新されたため、古いコミットからの公開を中止します")
        git(root, "checkout", "--detach", tip)
        version = current_version(root)
        if requested and requested != version:
            raise ValueError("再実行で別の版には変更できません。新しい手動実行で指定してください")
        return {"commit": tip, "version": version, "tag": "kbcs-v" + version, "publish": "true"}
    tags = [name.removeprefix("refs/tags/") for name in refs if name.startswith("refs/tags/kbcs-v")]
    existing = "kbcs-v" + current
    tag_ref = "refs/tags/" + existing
    target = refs.get(tag_ref + "^{}", refs.get(tag_ref))
    if (requested or reuse_tag) and target == source and (not requested or requested == current):
        return {"commit": source, "version": current, "tag": existing, "publish": "true"}
    version, previous = select_version(current, tags, requested)
    update_files(root, version, previous)
    git(root, "add", "--", "Cargo.toml", "Cargo.lock", "README.md", f"docs/releases/{version}.md")
    git(root, "-c", "user.name=github-actions[bot]", "-c", "user.email=41898282+github-actions[bot]@users.noreply.github.com",
        "commit", "--allow-empty", "-m", f"chore: release {version}", "-m", marker)
    git(root, "push", "origin", "HEAD:refs/heads/main")
    return {"commit": git(root, "rev-parse", "HEAD"), "version": version, "tag": "kbcs-v" + version, "publish": "true"}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    ref = os.environ.get("GITHUB_REF", "")
    requested = os.environ.get("KBCS_RELEASE_VERSION", "")
    publish = os.environ.get("KBCS_PUBLISH") == "true"
    mode = validate_mode(os.environ.get("GITHUB_EVENT_NAME"), os.environ.get("GITHUB_REPOSITORY"),
                         ref, publish, requested)
    if args.check:
        print(mode)
        if summary := os.environ.get("GITHUB_STEP_SUMMARY"):
            with open(summary, "a", encoding="utf-8") as stream:
                stream.write("## " + mode + "\n")
        return
    if not publish:
        raise ValueError("publishの明示指定がないため、採番・公開しません")
    result = prepare(ROOT, requested=requested, source=os.environ["GITHUB_SHA"],
                     publish_branch=ref == "refs/heads/main",
                     tag=ref.removeprefix("refs/tags/") if ref.startswith("refs/tags/") else "",
                     reuse_tag=False)
    if output := os.environ.get("GITHUB_OUTPUT"):
        with open(output, "a", encoding="utf-8") as stream:
            for name, value in result.items():
                stream.write(f"{name}={value}\n")
    print(json.dumps(result))


if __name__ == "__main__":
    main()

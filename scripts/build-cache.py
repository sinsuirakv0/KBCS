"""採番では失効せず、依存・機能・コンパイラ設定の変更で失効するキャッシュキー。"""
import hashlib
import json
from pathlib import Path
import tomllib


def dependency_digest(root):
    def read(path):
        return tomllib.loads((root / path).read_text(encoding="utf-8-sig"))

    manifest = read("Cargo.toml")
    workspace = manifest["workspace"]
    members = [read(Path(member) / "Cargo.toml") for member in workspace["members"]]
    names = {member["package"]["name"] for member in members}
    version = workspace["package"].pop("version")
    lock = read("Cargo.lock")
    for package in lock["package"]:
        if "source" not in package and package["name"] in names and package["version"] == version:
            del package["version"]
    inputs = [manifest, members, lock, read(".cargo/config.toml")]
    return hashlib.sha256(json.dumps(inputs, sort_keys=True).encode("utf-8")).hexdigest()


if __name__ == "__main__":
    print("digest=" + dependency_digest(Path(__file__).resolve().parents[1]))

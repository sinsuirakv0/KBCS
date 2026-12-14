import importlib.util
from pathlib import Path
import tempfile
import unittest


def load(name):
    path = Path(__file__).resolve().parents[1] / (name + ".py")
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


cache = load("build-cache")
phone = load("build-phone-runtime")


class BuildTest(unittest.TestCase):
    def test_missing_or_mixed_phone_artifacts_are_rejected(self):
        with tempfile.TemporaryDirectory() as folder:
            output = Path(folder)
            module = output / "kbcs-phone.mjs"
            wasm = output / "kbcs_phone.wasm"
            module.write_bytes(b"export default function() {}")
            wasm.write_bytes(b"\0asm\x01\0\0\0payload")
            expected = phone.runtime_digest(output)
            phone.verify_runtime(output, expected)
            with self.assertRaises(ValueError):
                phone.verify_runtime(output, "")
            for path in [module, wasm]:
                original = path.read_bytes()
                path.unlink()
                with self.subTest(missing=path.name), self.assertRaises(FileNotFoundError):
                    phone.verify_runtime(output, expected)
                for data in [b"", original + b"changed"]:
                    path.write_bytes(data)
                    with self.subTest(changed=path.name, data=data), self.assertRaises(ValueError):
                        phone.verify_runtime(output, expected)
                path.write_bytes(original)

    def test_dependency_cache_survives_only_workspace_version_bumps(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            (root / ".cargo").mkdir()
            (root / "crates/a").mkdir(parents=True)
            config = root / ".cargo/config.toml"
            config.write_text("", encoding="utf-8")
            member = root / "crates/a/Cargo.toml"
            member.write_text('[package]\nname = "a"\nversion.workspace = true\n', encoding="utf-8")

            def key(version, external):
                manifest = '[workspace]\nmembers = ["crates/a"]\n[workspace.package]\nversion = "' + version + '"\n'
                lock = ('version = 4\n[[package]]\nname = "a"\nversion = "' + version + '"\n'
                        '[[package]]\nname = "other"\nsource = "registry+fixture"\nversion = "' + external + '"\n')
                (root / "Cargo.toml").write_text(manifest, encoding="utf-8")
                (root / "Cargo.lock").write_text(lock, encoding="utf-8")
                return cache.dependency_digest(root)

            original = key("0.1.71", "1.0.0")
            self.assertEqual(original, key("0.1.72", "1.0.0"))
            self.assertNotEqual(original, key("0.1.72", "1.1.0"))
            config.write_text('[build]\nrustflags = ["-Copt-level=2"]\n', encoding="utf-8")
            self.assertNotEqual(original, key("0.1.71", "1.0.0"))
            config.write_text("", encoding="utf-8")
            member.write_text(member.read_text(encoding="utf-8") + "[features]\nabc=[]\n", encoding="utf-8")
            self.assertNotEqual(original, key("0.1.71", "1.0.0"))

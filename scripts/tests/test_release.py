# GitHubへ書き込まず、ローカルbareリポジトリで自動採番と再実行を確認する。
import importlib.util
import hashlib
import json
from pathlib import Path
import subprocess
import tempfile
import tomllib
import unittest
from unittest.mock import patch

SPEC = importlib.util.spec_from_file_location("prepare_release", Path(__file__).resolve().parents[1] / "prepare-release.py")
release = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(release)
PUBLISH_SPEC = importlib.util.spec_from_file_location("publish_release", Path(__file__).resolve().parents[1] / "publish-release.py")
publisher = importlib.util.module_from_spec(PUBLISH_SPEC)
PUBLISH_SPEC.loader.exec_module(publisher)


class ReleaseTest(unittest.TestCase):
    def test_dispatch_mode_is_read_only_by_default(self):
        for ref in ["refs/heads/main", "refs/tags/kbcs-v0.1.38", "refs/heads/ci/build-test"]:
            for repository in [release.REPOSITORY, "fork/KBCS"]:
                with self.subTest(ref=ref, repository=repository):
                    mode = release.validate_mode("workflow_dispatch", repository, ref, False, "")
                    self.assertTrue(mode.startswith("ビルドのみ"))
                    with self.assertRaisesRegex(ValueError, "publish"):
                        release.validate_mode("workflow_dispatch", repository, ref, False, "0.2.0")
        for ref, version in [("refs/heads/main", ""), ("refs/heads/main", "0.2.0"), ("refs/tags/kbcs-v0.1.38", "")]:
            mode = release.validate_mode("workflow_dispatch", release.REPOSITORY, ref, True, version)
            self.assertTrue(mode.startswith("公開"))
        for ref, version in [("refs/heads/ci/build-test", ""), ("refs/heads/main", "v0.2.0"),
                             ("refs/tags/kbcs-v0.1.38", "0.2.0"), ("refs/tags/kbcs-vinvalid", "")]:
            with self.subTest(ref=ref, version=version), self.assertRaises(ValueError):
                release.validate_mode("workflow_dispatch", release.REPOSITORY, ref, True, version)
        with self.assertRaises(ValueError):
            release.validate_mode("workflow_dispatch", "fork/KBCS", "refs/heads/main", True, "")

    def test_only_dedicated_build_branches_allow_push_and_never_publish(self):
        branch = "refs/heads/ci/build-smoke"
        self.assertTrue(release.validate_mode("push", release.REPOSITORY, branch, False, "").startswith("ビルドのみ"))
        for ref in ["refs/heads/main", "refs/tags/kbcs-v0.1.38", "refs/heads/feature", branch + "/nested"]:
            with self.subTest(ref=ref), self.assertRaises(ValueError):
                release.validate_mode("push", release.REPOSITORY, ref, False, "")
        for event, repository, publish in [("push", "fork/KBCS", False), ("push", release.REPOSITORY, True),
                                            ("pull_request", release.REPOSITORY, False)]:
            with self.subTest(event=event, repository=repository), self.assertRaises(ValueError):
                release.validate_mode(event, repository, branch, publish, "")

    def test_version_selection(self):
        tags = ["native-v15.7.2", "kbcs-v0.1.8", "kbcs-v0.1.36"]
        self.assertEqual(release.select_version("0.1.36", tags)[0], "0.1.37")
        self.assertEqual(release.select_version("0.2.0", tags)[0], "0.2.0")
        self.assertEqual(release.select_version("0.1.36", tags, "1.0.0")[0], "1.0.0")
        for invalid in ["0.1.36", "0.1.30", "v0.2.0", "0.02.0", "0.2.0\nother"]:
            with self.subTest(version=invalid), self.assertRaises(ValueError):
                release.select_version("0.1.36", tags, invalid)

    def test_prepare_commit_retry_and_explicit_version(self):
        with tempfile.TemporaryDirectory(prefix="kbcs-release-") as temporary:
            base = Path(temporary)
            remote, root = base / "remote.git", base / "source"
            release.git(base, "init", "--bare", str(remote))
            release.git(base, "init", "--initial-branch=main", str(root))
            release.git(root, "config", "user.name", "Fixture")
            release.git(root, "config", "user.email", "fixture@example.invalid")
            release.git(root, "config", "core.autocrlf", "false")
            (root / "Cargo.toml").write_text('[workspace]\nmembers = ["crates/a", "crates/b"]\n[workspace.package]\nversion = "0.1.36"\n', encoding="utf-8")
            for name in ["a", "b"]:
                folder = root / "crates" / name
                folder.mkdir(parents=True)
                (folder / "Cargo.toml").write_text(f'[package]\nname = "kbcs-{name}"\nversion.workspace = true\n', encoding="utf-8")
            (root / "Cargo.lock").write_text('version = 4\n\n[[package]]\nname = "kbcs-a"\nversion = "0.1.36"\n\n[[package]]\nname = "kbcs-b"\nversion = "0.1.36"\n', encoding="utf-8")
            (root / "README.md").write_text('インストールファイル（v0.1.36）\nkbcs-v0.1.36/KBCS-0.1.36-macos-x64.zip\n', encoding="utf-8-sig")
            release.git(root, "add", ".")
            release.git(root, "commit", "-m", "fixture")
            release.git(root, "tag", "-a", "kbcs-v0.1.36", "-m", "fixture")
            (root / "feature.txt").write_text("new source\n", encoding="ascii")
            release.git(root, "add", "feature.txt")
            release.git(root, "commit", "-m", "feature")
            release.git(root, "remote", "add", "origin", str(remote))
            release.git(root, "push", "origin", "main", "--tags")
            # Actionsと同じ履歴1件・ローカルタグなしで、remoteだけを採番根拠にする。
            root = base / "shallow"
            release.git(base, "clone", "--branch", "main", "--depth=1", "--no-tags", remote.as_uri(), str(root))
            self.assertEqual(release.git(root, "tag", "--list"), "")
            source = release.git(root, "rev-parse", "HEAD")
            prepared = release.prepare(root, source=source, publish_branch=True)
            self.assertEqual(prepared["version"], "0.1.37")
            self.assertNotEqual(prepared["commit"], source)
            self.assertEqual(release.git(root, "rev-parse", "HEAD^"), source)
            self.assertEqual(release.git(root, "ls-remote", "origin", "refs/heads/main").split()[0], prepared["commit"])
            lock = tomllib.loads((root / "Cargo.lock").read_text(encoding="utf-8"))
            self.assertEqual({p["version"] for p in lock["package"]}, {"0.1.37"})
            self.assertIn("kbcs-v0.1.37/KBCS-0.1.37", (root / "README.md").read_text(encoding="utf-8"))
            self.assertFalse((root / "README.md").read_bytes().startswith(b"\xef\xbb\xbf"))
            self.assertFalse((root / "docs/releases/0.1.37.md").read_bytes().startswith(b"\xef\xbb\xbf"))
            self.assertTrue((root / "docs/releases/0.1.37.md").read_text(encoding="utf-8").startswith("# Kenkou Battle Cats Simulator 0.1.37\n"))

            release.git(root, "checkout", "--detach", source)
            self.assertEqual(release.prepare(root, source=source, publish_branch=True), prepared)
            with self.assertRaisesRegex(ValueError, "再実行"):
                release.git(root, "checkout", "--detach", source)
                release.prepare(root, source=source, publish_branch=True, requested="0.3.0")
            changed = release.prepare(root, source=prepared["commit"], publish_branch=True, requested="0.2.0")
            self.assertEqual(changed["version"], "0.2.0")
            with self.assertRaisesRegex(ValueError, "main"):
                release.git(root, "checkout", "--detach", source)
                release.prepare(root, source=source, publish_branch=True)

    def test_readonly_and_tag_contract(self):
        with tempfile.TemporaryDirectory(prefix="kbcs-release-readonly-") as temporary:
            root = Path(temporary)
            release.git(root, "init")
            (root / "Cargo.toml").write_text('[workspace.package]\nversion = "0.1.36"\n', encoding="utf-8")
            release.git(root, "add", ".")
            release.git(root, "-c", "user.name=Fixture", "-c", "user.email=fixture@example.invalid", "commit", "-m", "fixture")
            result = release.prepare(root)
            self.assertEqual(result["publish"], "false")
            self.assertEqual(release.prepare(root, tag="kbcs-v0.1.36")["publish"], "true")
            with self.assertRaises(ValueError):
                release.prepare(root, tag="kbcs-v0.1.37")
            self.assertEqual(release.git(root, "status", "--porcelain"), "")


class PublisherTest(unittest.TestCase):
    def test_new_tag_pending_404_is_retried_read_only(self):
        temporary = subprocess.CompletedProcess([], 1, "", "gh: Not Found (HTTP 404)")
        found = subprocess.CompletedProcess([], 0, '{"object":{"sha":"fixture"}}', "")
        with patch.object(publisher, "gh", side_effect=[temporary, temporary, found]) as gh, \
             patch.object(publisher.time, "sleep") as sleep:
            self.assertIs(publisher.read_new_tag("refs/tags/kbcs-v0.1.74"), found)
        self.assertEqual(len(gh.call_args_list), 3)
        self.assertTrue(all(c.args == ("api", "refs/tags/kbcs-v0.1.74")
                            and c.kwargs == {"check": False} for c in gh.call_args_list))
        self.assertEqual([c.args for c in sleep.call_args_list], [(1,), (2,)])

    def test_new_tag_stops_on_non_404_or_exhausted_reads(self):
        url = "refs/tags/kbcs-v0.1.74"
        for message, count in [("gh: Forbidden (HTTP 403)", 1), ("gh: Not Found (HTTP 404)", 7)]:
            with self.subTest(message=message), \
                 patch.object(publisher, "gh", return_value=subprocess.CompletedProcess([], 1, "", message)) as gh, \
                 patch.object(publisher.time, "sleep"), self.assertRaisesRegex(RuntimeError, message.split(" (")[0]):
                publisher.read_new_tag(url)
            self.assertEqual(gh.call_count, count)

    def setUp(self):
        temporary = tempfile.TemporaryDirectory(prefix="kbcs-publish-")
        self.addCleanup(temporary.cleanup)
        self.root, self.commit = Path(temporary.name), "a" * 40
        (self.root / "Cargo.toml").write_text('[workspace.package]\nversion = "0.1.38"\n', encoding="utf-8")
        notes = self.root / "docs/releases/0.1.38.md"
        notes.parent.mkdir(parents=True)
        notes.write_text("fixture\n", encoding="utf-8-sig")
        self.folder = self.root / ".local/release"
        self.folder.mkdir(parents=True)
        for platform, target in publisher.TARGETS.items():
            name = f"KBCS-0.1.38-{platform}"
            data = platform.encode("ascii")
            digest = hashlib.sha256(data).hexdigest()
            (self.folder / (name + ".zip")).write_bytes(data)
            (self.folder / (name + ".json")).write_text(json.dumps({
                "version": "0.1.38", "commit": self.commit, "sha256": digest,
                "target": target, "archive": name + ".zip"}), encoding="utf-8")
            (self.folder / (name + ".zip.sha256")).write_text(f"{digest}  {name}.zip\n", encoding="ascii")
        self.environment = {"GITHUB_REPOSITORY": "sinsuirakv0/Kenkou-Battle-Cats-Simulator", "KBCS_RELEASE_TAG": "kbcs-v0.1.38",
                            "GITHUB_EVENT_NAME": "workflow_dispatch", "GITHUB_REF": "refs/heads/main", "KBCS_PUBLISH": "true",
                            "KBCS_RELEASE_COMMIT": self.commit, "KBCS_RELEASE_PLATFORM": "windows-x64"}
        self.tag_commit, self.created, self.draft = None, False, True
        self.assets, self.uploads, self.deleted = {}, [], []
        self.corrupt = ""
        self.calls = []
        self.after_tag_create = []
        self.tag_create_error = None
        self.created_tag_target = self.commit

    def gh(self, *args, check=True):
        self.calls.append(args)
        output, code = {}, 0
        if args[0] == "api":
            url = args[1]
            if "/git/ref/tags/" in url:
                if self.tag_commit and self.after_tag_create:
                    error = self.after_tag_create.pop(0)
                    return subprocess.CompletedProcess(args, 1, "", error)
                code = 0 if self.tag_commit else 1
                output = {"object": {"type": "commit", "sha": self.tag_commit}}
            elif url.endswith("/git/refs"):
                self.assertIn("sha=" + self.commit, args)
                if self.tag_create_error:
                    self.assertTrue(check)
                    raise RuntimeError(self.tag_create_error)
                self.tag_commit = self.created_tag_target
            else:
                output = {"assets": list(self.assets.values())}
        elif args[1] == "view":
            code = 0 if self.created else 1
            output = {"isDraft": self.draft, "apiUrl": "https://api.github.com/repos/sinsuirakv0/Kenkou-Battle-Cats-Simulator/releases/1", "url": "fixture"}
        elif args[1] == "create":
            self.created = True
        elif args[1] == "upload":
            path = Path(args[3])
            if not self.draft:
                if "--clobber" in args:
                    self.assertFalse(path.name.endswith(".zip"))
                    archive = path.name.removesuffix(".json").removesuffix(".zip.sha256") + ".zip"
                    self.assertNotIn(archive, self.assets)
                else:
                    self.assertNotIn(path.name, self.assets)
            self.uploads.append(path.name)
            self.assets[path.name] = {"name": path.name, "size": path.stat().st_size,
                                      "digest": "sha256:" + hashlib.sha256(path.read_bytes()).hexdigest()}
            if path.name.endswith(self.corrupt) and self.corrupt:
                self.assets[path.name]["digest"] = "sha256:wrong"
        elif args[1] == "delete-asset":
            self.deleted.append(args[3])
            self.assets.pop(args[3], None)
        elif args[1] == "edit":
            self.draft = False
        else:
            self.fail("Unexpected GitHub call: " + str(args))
        missing = "release not found" if args[0] == "release" else "gh: Not Found (HTTP 404)"
        return subprocess.CompletedProcess(args, code, json.dumps(output), missing if code else "")

    def publish(self, platform="windows-x64"):
        environment = {**self.environment, "KBCS_RELEASE_PLATFORM": platform}
        with patch.object(publisher, "ROOT", self.root), patch.object(publisher, "gh", self.gh), \
                patch.object(publisher.subprocess, "check_output", return_value=self.commit), \
                patch.dict(publisher.os.environ, environment), patch("builtins.print"):
            publisher.main()

    def assert_tag_trace(self, expected):
        operations = [("create" if call[1].endswith("/git/refs") else "read")
                      for call in self.calls if call[0] == "api" and "/git/ref" in call[1]]
        self.assertEqual(operations, expected)
        for call in self.calls:
            if call[0] == "api" and call[1].endswith("/git/refs"):
                self.assertEqual(call[2:4], ("--method", "POST"))

    def test_publish_waits_for_visibility_before_touching_the_release(self):
        self.after_tag_create = ["gh: Not Found (HTTP 404)"] * 2
        with patch.object(publisher.time, "sleep") as sleep:
            self.publish("macos-arm64")
        self.assert_tag_trace(["read", "create", "read", "read", "read"])
        self.assertEqual([call.args for call in sleep.call_args_list], [(1,), (2,)])
        first_release = next(i for i, call in enumerate(self.calls) if call[0] == "release")
        self.assertEqual(first_release, 5)
        self.assertEqual(len(self.uploads), 3)

    def test_publish_tag_visibility_timeout_never_creates_or_uploads_release(self):
        self.after_tag_create = ["gh: Not Found (HTTP 404)"] * 7
        with patch.object(publisher.time, "sleep") as sleep, self.assertRaisesRegex(RuntimeError, "反映"):
            self.publish("macos-arm64")
        self.assert_tag_trace(["read", "create"] + ["read"] * 7)
        self.assertEqual(sum(args.args[0] for args in sleep.call_args_list), 63)
        self.assertFalse(any(call[0] == "release" for call in self.calls))

    def test_publish_stops_on_post_create_rate_limit_after_one_404(self):
        self.after_tag_create = ["gh: Not Found (HTTP 404)", "gh: Too Many Requests (HTTP 429)"]
        with patch.object(publisher.time, "sleep") as sleep, self.assertRaisesRegex(RuntimeError, "HTTP 429"):
            self.publish()
        self.assert_tag_trace(["read", "create", "read", "read"])
        sleep.assert_called_once_with(1)
        self.assertFalse(any(call[0] == "release" for call in self.calls))

    def test_publish_checks_target_after_visibility_without_overwriting(self):
        self.after_tag_create = ["gh: Not Found (HTTP 404)"]
        self.created_tag_target = "b" * 40
        with patch.object(publisher.time, "sleep"), self.assertRaisesRegex(ValueError, "コミット"):
            self.publish()
        self.assert_tag_trace(["read", "create", "read", "read"])
        self.assertFalse(any(call[0] == "release" for call in self.calls))

    def test_publish_does_not_retry_post_after_duplicate_reference(self):
        self.tag_create_error = "gh: Reference already exists (HTTP 422)"
        with patch.object(publisher.time, "sleep") as sleep, self.assertRaisesRegex(RuntimeError, "HTTP 422"):
            self.publish()
        self.assert_tag_trace(["read", "create"])
        sleep.assert_not_called()
        self.assertFalse(any(call[0] == "release" for call in self.calls))

    def test_publish_existing_tag_has_no_read_delay_or_write(self):
        self.tag_commit = self.commit
        with patch.object(publisher.time, "sleep") as sleep:
            self.publish()
        self.assert_tag_trace(["read"])
        sleep.assert_not_called()
        self.assertEqual(len(self.uploads), 3)

    def test_platforms_publish_independently_and_retry_without_overwriting(self):
        for index, platform in enumerate(publisher.TARGETS, 1):
            self.publish(platform)
            self.assertFalse(self.draft)
            self.assertEqual(len(self.assets), index * 3)
            self.assertEqual(self.uploads[-3:], [f"KBCS-0.1.38-{platform}{suffix}"
                                               for suffix in [".json", ".zip.sha256", ".zip"]])
            count = len(self.uploads)
            self.publish(platform)
            self.assertEqual(len(self.uploads), count)

    def test_publisher_checks_permission_even_if_caller_passes_publish(self):
        for key, value in [("GITHUB_REPOSITORY", "fork/KBCS"), ("GITHUB_REPOSITORY", "sinsuirakv0/" + "KBCS"),
                           ("GITHUB_EVENT_NAME", "push"),
                           ("GITHUB_REF", "refs/heads/ci/build-test"), ("GITHUB_REF", "refs/tags/kbcs-v0.1.99"),
                           ("KBCS_PUBLISH", "false")]:
            with self.subTest(key=key, value=value), patch.dict(self.environment, {key: value}), self.assertRaises(ValueError):
                self.publish()
            self.assertIsNone(self.tag_commit)
            self.assertFalse(self.created)
        self.environment["GITHUB_REF"] = "refs/tags/kbcs-v0.1.38"
        with self.assertRaisesRegex(ValueError, "再作成"):
            self.publish()
        self.assertIsNone(self.tag_commit)
        self.tag_commit = self.commit
        self.publish()
        self.assertEqual(len(self.uploads), 3)

    def test_ambiguous_github_errors_do_not_create_a_tag_or_release(self):
        for error in ["gh: Forbidden (HTTP 403)", "gh: Bad Gateway (HTTP 502)", "connection reset"]:
            with self.subTest(error=error), patch.object(self, "gh", return_value=subprocess.CompletedProcess(
                    [], 1, "", error)) as gh, self.assertRaises(RuntimeError):
                self.publish()
            self.assertEqual(gh.call_count, 1)

    def test_wrong_source_and_cpu_are_rejected_before_upload(self):
        self.tag_commit = "b" * 40
        with self.assertRaisesRegex(ValueError, "コミット"):
            self.publish()
        self.assertFalse(self.created)
        self.tag_commit = None
        path = self.folder / "KBCS-0.1.38-windows-x64.json"
        metadata = json.loads(path.read_text(encoding="utf-8"))
        metadata["target"] = "aarch64-apple-darwin"
        path.write_text(json.dumps(metadata), encoding="utf-8")
        with self.assertRaisesRegex(ValueError, "CPU"):
            self.publish()
        self.assertEqual(self.uploads, [])

    def test_incomplete_package_is_rejected_before_release_creation(self):
        (self.folder / "KBCS-0.1.38-windows-x64.zip.sha256").unlink()
        with self.assertRaises(FileNotFoundError):
            self.publish()
        self.assertFalse(self.created)

    def test_public_assets_are_immutable(self):
        self.publish()
        self.assets[self.uploads[-1]]["digest"] = "sha256:wrong"
        with self.assertRaisesRegex(ValueError, "上書き"):
            self.publish()
        self.assertEqual(len(self.uploads), 3)
        self.assertEqual(self.deleted, [])

    def test_bad_sidecar_keeps_first_release_private_and_retry_repairs_draft(self):
        self.corrupt = ".json"
        with self.assertRaisesRegex(ValueError, "付属情報"):
            self.publish()
        self.assertTrue(self.draft)
        self.assertFalse(any(name.endswith(".zip") for name in self.assets))
        self.corrupt = ""
        self.publish()
        self.assertFalse(self.draft)
        self.assertEqual(len(self.assets), 3)

    def test_failed_mac_addition_removes_only_its_unverified_zip(self):
        self.publish()
        windows = dict(self.assets)
        self.corrupt = ".zip"
        with self.assertRaisesRegex(ValueError, "SHA"):
            self.publish("macos-arm64")
        self.assertFalse(self.draft)
        self.assertEqual(self.deleted, ["KBCS-0.1.38-macos-arm64.zip"])
        for name, asset in windows.items():
            self.assertEqual(self.assets[name], asset)
        self.corrupt = ""
        self.publish("macos-arm64")
        self.assertEqual(len(self.assets), 6)

    def test_incomplete_public_sidecars_and_interrupted_upload_can_be_retried(self):
        self.publish()
        self.corrupt = ".json"
        with self.assertRaisesRegex(ValueError, "付属情報"):
            self.publish("macos-arm64")
        name = "KBCS-0.1.38-macos-arm64.zip"
        self.assets[name] = {"name": name, "state": "starter", "size": 0, "digest": None}
        self.corrupt = ""
        self.publish("macos-arm64")
        self.assertEqual(len(self.assets), 6)
        self.assertEqual(self.assets[name]["size"], len(b"macos-arm64"))


if __name__ == "__main__":
    unittest.main()

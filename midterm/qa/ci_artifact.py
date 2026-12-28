"""Seal and verify the exact generated files shared by CI jobs."""
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]
OUTPUTS = ("midterm/build", "midterm/site", "Nile-City-Two-Lessons.html")
MANIFEST = ROOT / "qa-artifact" / "manifest.json"


def digest(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def snapshot():
    sha = subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=ROOT, text=True).strip()
    assert sha == os.environ["GITHUB_SHA"], "Wrong source checkout"
    files = {}
    for rel in OUTPUTS:
        root = ROOT / rel
        assert root.exists() and not root.is_symlink(), f"Missing or symlinked output: {rel}"
        paths = sorted(root.rglob("*")) if root.is_dir() else [root]
        for path in paths:
            assert not path.is_symlink(), f"Symlinked build output: {path}"
            if path.is_file():
                files[path.relative_to(ROOT).as_posix()] = {
                    "size": path.stat().st_size, "sha256": digest(path)}
    assert files, "Empty build artifact"
    return {"source_sha": sha, "files": files}


if __name__ == "__main__":
    assert len(sys.argv) == 2 and sys.argv[1] in ("seal", "verify")
    actual = snapshot()
    if sys.argv[1] == "seal":
        MANIFEST.parent.mkdir(exist_ok=True)
        MANIFEST.write_text(json.dumps(actual, sort_keys=True) + "\n", encoding="utf-8")
    else:
        assert actual == json.loads(MANIFEST.read_text(encoding="utf-8")), "Build manifest mismatch"
    print(f"{sys.argv[1]}: {actual['source_sha']} ({len(actual['files'])} files)")

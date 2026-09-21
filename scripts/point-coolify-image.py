import json
import os
import sys
import urllib.error
import urllib.request

COOLIFY_BASE = os.environ.get("COOLIFY_BASE_URL", "http://185.184.210.52:8000").rstrip("/")
TOKEN = os.environ.get("COOLIFY_TOKEN", "").strip()
IMAGE_TAG = os.environ.get("IMAGE_TAG", "").strip()


def fail(message: str) -> None:
    print(message, file=sys.stderr)
    raise SystemExit(1)


def request(path: str, method: str = "GET", body: dict | None = None):
    if not TOKEN:
        fail("COOLIFY_TOKEN missing")
    data = None if body is None else json.dumps(body).encode()
    req = urllib.request.Request(
        f"{COOLIFY_BASE}{path}",
        data=data,
        method=method,
        headers={
            "Authorization": f"Bearer {TOKEN}",
            "Accept": "application/json",
            "Content-Type": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            raw = resp.read().decode()
            return resp.status, json.loads(raw) if raw else {}
    except urllib.error.HTTPError as exc:
        fail(f"Coolify {method} {path} HTTP {exc.code}")


def applications(payload) -> list:
    if isinstance(payload, list):
        return payload
    if isinstance(payload, dict):
        data = payload.get("data", payload.get("applications", []))
        if isinstance(data, list):
            return data
    return []


def blob(app: dict) -> str:
    return " ".join(
        str(app.get(field) or "")
        for field in ("name", "fqdn", "git_repository", "docker_registry_image_name", "description")
    ).lower()


def pick(apps: list) -> dict:
    ranked = []
    for app in apps:
        if not isinstance(app, dict):
            continue
        text = blob(app)
        if "qr-menu-site" not in text and "menu-site" not in text:
            continue
        ranked.append((2 if "stage" in text else 1, app))
    if not ranked:
        fail("qr-menu-site Coolify application not found")
    ranked.sort(key=lambda item: item[0], reverse=True)
    return ranked[0][1]


def main() -> None:
    if not IMAGE_TAG:
        fail("IMAGE_TAG missing")
    _, payload = request("/api/v1/applications")
    app = pick(applications(payload))
    uuid = str(app.get("uuid") or "")
    if not uuid:
        fail("Coolify application uuid missing")
    status, _ = request(
        f"/api/v1/applications/{uuid}",
        method="PATCH",
        body={"docker_registry_image_tag": IMAGE_TAG},
    )
    print(f"coolify {uuid} tag {IMAGE_TAG} status {status}")


if __name__ == "__main__":
    main()

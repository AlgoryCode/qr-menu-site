import json
import mimetypes
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

import boto3
from botocore.config import Config
from botocore.exceptions import BotoCoreError, ClientError

COOLIFY_BASE = os.environ.get("COOLIFY_BASE_URL", "http://185.184.210.52:8000").rstrip("/")
COOLIFY_TOKEN = os.environ.get("COOLIFY_TOKEN", "").strip()
PREFERRED_APP = os.environ.get("COOLIFY_QR_SERVICE_UUID", "qhtkkldcm5dyab07cmleow37").strip()
THEMES_DIR = Path(__file__).resolve().parents[1] / "public" / "themes"
CACHE_CONTROL = "public, max-age=31536000, immutable"
PUBLIC_ENDPOINTS = [
    "https://images.algorycode.com",
    "http://185.184.210.52:8333",
]
CONTENT_TYPES = {
    ".css": "text/css",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".woff2": "font/woff2",
}


def fail(message: str) -> None:
    print(message, file=sys.stderr)
    raise SystemExit(1)


def coolify_get(path: str):
    if not COOLIFY_TOKEN:
        fail("COOLIFY_TOKEN missing")
    req = urllib.request.Request(
        f"{COOLIFY_BASE}{path}",
        headers={"Authorization": f"Bearer {COOLIFY_TOKEN}", "Accept": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            return json.loads(resp.read().decode())
    except urllib.error.HTTPError as exc:
        fail(f"Coolify {path} HTTP {exc.code}")


def env_items(payload) -> list:
    if isinstance(payload, list):
        return payload
    if isinstance(payload, dict):
        data = payload.get("data", payload.get("envs", []))
        if isinstance(data, list):
            return data
    return []


def env_map(items: list) -> dict[str, str]:
    out: dict[str, str] = {}
    for item in items:
        if not isinstance(item, dict):
            continue
        key = str(item.get("key") or "").strip()
        value = str(item.get("real_value") or item.get("value") or "").strip()
        if key and value:
            out[key] = value
    return out


def application_name(app: dict) -> str:
    return " ".join(
        str(app.get(field) or "")
        for field in ("name", "fqdn", "git_repository", "description")
    ).lower()


def pick_application(apps: list) -> dict:
    by_uuid = {str(app.get("uuid") or ""): app for app in apps if isinstance(app, dict)}
    if PREFERRED_APP in by_uuid:
        return by_uuid[PREFERRED_APP]
    for app in by_uuid.values():
        name = application_name(app)
        if "qr-service" in name or "algoryqr-service" in name:
            return app
    fail("qr-service Coolify application not found")
    raise AssertionError


def storage_from_coolify() -> dict[str, str]:
    apps_payload = coolify_get("/api/v1/applications")
    apps = apps_payload if isinstance(apps_payload, list) else env_items(apps_payload)
    app = pick_application(apps)
    uuid = str(app.get("uuid") or "")
    if not uuid:
        fail("Coolify application uuid missing")
    envs = env_map(env_items(coolify_get(f"/api/v1/applications/{uuid}/envs")))
    access_key = envs.get("STORAGE_ACCESS_KEY", "")
    secret_key = envs.get("STORAGE_SECRET_KEY", "")
    bucket = envs.get("STORAGE_BUCKET", "qr-product-images")
    if not access_key or not secret_key:
        fail("STORAGE_ACCESS_KEY or STORAGE_SECRET_KEY missing on qr-service")
    print(f"using Coolify app {uuid} bucket {bucket}")
    return {"access_key": access_key, "secret_key": secret_key, "bucket": bucket}


def theme_files() -> list[tuple[Path, str]]:
    if not THEMES_DIR.is_dir():
        fail(f"missing {THEMES_DIR}")
    files = []
    for path in sorted(THEMES_DIR.rglob("*")):
        if path.is_file():
            files.append((path, "themes/" + path.relative_to(THEMES_DIR).as_posix()))
    if not files:
        fail("no theme pack files")
    return files


def content_type_for(path: Path) -> str:
    suffix = path.suffix.lower()
    if suffix in CONTENT_TYPES:
        return CONTENT_TYPES[suffix]
    guessed, _ = mimetypes.guess_type(path.name)
    if guessed:
        return guessed
    fail(f"unknown content type {path}")
    raise AssertionError


def s3_client(endpoint: str, access_key: str, secret_key: str):
    return boto3.client(
        "s3",
        endpoint_url=endpoint,
        aws_access_key_id=access_key,
        aws_secret_access_key=secret_key,
        region_name="us-east-1",
        config=Config(
            signature_version="s3v4",
            s3={"addressing_style": "path"},
            request_checksum_calculation="when_required",
            response_checksum_validation="when_required",
        ),
    )


def upload_all(client, bucket: str) -> int:
    count = 0
    for path, key in theme_files():
        body = path.read_bytes()
        client.put_object(
            Bucket=bucket,
            Key=key,
            Body=body,
            ContentType=content_type_for(path),
            CacheControl=CACHE_CONTROL,
        )
        print(f"put {key} ({len(body)} bytes)")
        count += 1
    return count


def main() -> None:
    storage = storage_from_coolify()
    last_error: Exception | None = None
    for endpoint in PUBLIC_ENDPOINTS:
        client = s3_client(endpoint, storage["access_key"], storage["secret_key"])
        try:
            count = upload_all(client, storage["bucket"])
            print(f"seeded {count} objects via {endpoint}")
            return
        except (BotoCoreError, ClientError) as exc:
            last_error = exc
            print(f"endpoint failed {endpoint}: {exc.__class__.__name__}")
    fail(f"upload failed: {last_error}")


if __name__ == "__main__":
    main()

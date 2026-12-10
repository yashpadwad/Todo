#!/usr/bin/env python3
"""Attach local files (e.g. QA screenshots) to a Jira Cloud issue.

Standard library only. Credentials come from environment variables and are
never printed:
  JIRA_BASE_URL   e.g. https://<your-site>.atlassian.net
  JIRA_EMAIL      Atlassian account email
  JIRA_API_TOKEN  API token from https://id.atlassian.com/manage-profile/security/api-tokens

Usage:
  python .claude/skills/odc-dev-qa-ecosystem/scripts/jira_attach.py --check
  python .claude/skills/odc-dev-qa-ecosystem/scripts/jira_attach.py --issue ABC-123 --file qa-artifacts/x/01-before.png [--file ...]
"""

import argparse
import base64
import json
import mimetypes
import os
import sys
import urllib.error
import urllib.request
import uuid

ENV_VARS = ("JIRA_BASE_URL", "JIRA_EMAIL", "JIRA_API_TOKEN")

SETUP_HELP = """Jira screenshot upload is not configured. Set these environment variables
(values are never printed by this script), then restart the terminal / Claude Code:

  PowerShell (current user, persistent):
    [Environment]::SetEnvironmentVariable("JIRA_BASE_URL", "https://<your-site>.atlassian.net", "User")
    [Environment]::SetEnvironmentVariable("JIRA_EMAIL", "<your-atlassian-email>", "User")
    [Environment]::SetEnvironmentVariable("JIRA_API_TOKEN", "<api-token>", "User")

  bash / zsh:
    export JIRA_BASE_URL="https://<your-site>.atlassian.net"
    export JIRA_EMAIL="<your-atlassian-email>"
    export JIRA_API_TOKEN="<api-token>"

Create a token at https://id.atlassian.com/manage-profile/security/api-tokens
Until then, reference the local screenshot paths in the Jira issue instead."""


def missing_vars():
    return [name for name in ENV_VARS if not os.environ.get(name, "").strip()]


def build_multipart(path):
    boundary = uuid.uuid4().hex
    filename = os.path.basename(path)
    ctype = mimetypes.guess_type(filename)[0] or "application/octet-stream"
    with open(path, "rb") as fh:
        data = fh.read()
    head = (
        f"--{boundary}\r\n"
        f'Content-Disposition: form-data; name="file"; filename="{filename}"\r\n'
        f"Content-Type: {ctype}\r\n\r\n"
    ).encode("utf-8")
    tail = f"\r\n--{boundary}--\r\n".encode("utf-8")
    return head + data + tail, f"multipart/form-data; boundary={boundary}"


def upload(base_url, auth_header, issue, path):
    body, content_type = build_multipart(path)
    url = f"{base_url.rstrip('/')}/rest/api/3/issue/{issue}/attachments"
    req = urllib.request.Request(url, data=body, method="POST")
    req.add_header("Authorization", auth_header)
    req.add_header("X-Atlassian-Token", "no-check")
    req.add_header("Content-Type", content_type)
    req.add_header("Accept", "application/json")
    with urllib.request.urlopen(req, timeout=60) as resp:
        return json.loads(resp.read().decode("utf-8") or "[]")


def main():
    parser = argparse.ArgumentParser(
        description="Attach files to a Jira Cloud issue using JIRA_BASE_URL, JIRA_EMAIL and JIRA_API_TOKEN from the environment."
    )
    parser.add_argument("--issue", help="Jira issue key, e.g. ABC-123")
    parser.add_argument("--file", action="append", default=[], metavar="PATH",
                        help="File to attach; repeat for several files")
    parser.add_argument("--check", action="store_true",
                        help="Only verify the env vars are set (values are not printed)")
    args = parser.parse_args()

    missing = missing_vars()
    if args.check:
        for name in ENV_VARS:
            print(f"{name}: {'missing' if name in missing else 'set'}")
        if missing:
            print("\n" + SETUP_HELP)
            return 1
        print("OK: Jira attachment upload is configured.")
        return 0

    if not args.issue or not args.file:
        parser.error("--issue and at least one --file are required (or use --check)")
    if missing:
        print(f"Missing environment variables: {', '.join(missing)}\n\n{SETUP_HELP}", file=sys.stderr)
        return 2

    bad = [p for p in args.file if not os.path.isfile(p)]
    if bad:
        print(f"File not found: {', '.join(bad)}", file=sys.stderr)
        return 2

    token = base64.b64encode(
        f"{os.environ['JIRA_EMAIL'].strip()}:{os.environ['JIRA_API_TOKEN'].strip()}".encode("utf-8")
    ).decode("ascii")
    auth_header = f"Basic {token}"
    base_url = os.environ["JIRA_BASE_URL"].strip()

    failures = 0
    for path in args.file:
        try:
            result = upload(base_url, auth_header, args.issue, path)
            names = ", ".join(a.get("filename", "?") for a in result) or os.path.basename(path)
            print(f"Attached to {args.issue}: {names}")
        except urllib.error.HTTPError as err:
            failures += 1
            print(f"FAILED {os.path.basename(path)}: HTTP {err.code} {err.reason}", file=sys.stderr)
        except urllib.error.URLError as err:
            failures += 1
            print(f"FAILED {os.path.basename(path)}: {err.reason}", file=sys.stderr)
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())

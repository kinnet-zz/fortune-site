#!/usr/bin/env python3
"""Paced, bounded daily horoscope generation runner."""
from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import random
import sys
import time
import urllib.error
import urllib.request
from collections import Counter
from typing import Any, Callable

ENDPOINT = "https://fortune-site-6dg.pages.dev/api/daily-horoscope/generate-all"
LANGS = ("ko", "en", "ja")
ZODIACS = ("aries", "taurus", "gemini", "cancer", "leo", "virgo", "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces")
REQUEST_TIMEOUT = 120
RUNTIME_BUDGET = 21 * 60
RETRY_DELAY = 300


def valid_date(value: str) -> bool:
    try:
        dt.date.fromisoformat(value)
        return len(value) == 10
    except (TypeError, ValueError):
        return False


def parse_response(status: int, body: bytes, lang: str, zodiac: str) -> dict[str, Any]:
    """Validate one-result endpoint response; malformed/non-2xx is a failure."""
    if status != 200:
        return {"lang": lang, "zodiac": zodiac, "status": "error", "error": f"HTTP {status}"}
    try:
        data = json.loads(body.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError):
        return {"lang": lang, "zodiac": zodiac, "status": "error", "error": "malformed JSON"}
    if not isinstance(data, dict) or not isinstance(data.get("results"), list):
        return {"lang": lang, "zodiac": zodiac, "status": "error", "error": "invalid response shape"}
    matches = [r for r in data["results"] if isinstance(r, dict) and r.get("lang") == lang and r.get("zodiac") == zodiac]
    if len(matches) != 1:
        return {"lang": lang, "zodiac": zodiac, "status": "error", "error": "missing or duplicate result"}
    result = matches[0]
    if result.get("status") not in ("ok", "error"):
        return {"lang": lang, "zodiac": zodiac, "status": "error", "error": "invalid result status"}
    return result


def request_one(date: str, lang: str, zodiac: str, secret: str, opener: Callable = urllib.request.urlopen) -> dict[str, Any]:
    payload = json.dumps({"date": date, "lang": lang, "zodiac": zodiac}).encode()
    req = urllib.request.Request(ENDPOINT, data=payload, headers={
        "Authorization": f"Bearer {secret}", "Content-Type": "application/json",
        # Cloudflare rejects Python's default urllib User-Agent before the API.
        "User-Agent": "Mozilla/5.0",
    }, method="POST")
    try:
        with opener(req, timeout=REQUEST_TIMEOUT) as response:
            return parse_response(response.status, response.read(), lang, zodiac)
    except urllib.error.HTTPError as exc:
        try:
            exc.read()
        except Exception:
            pass
        return {"lang": lang, "zodiac": zodiac, "status": "error", "error": f"HTTP {exc.code}"}
    except Exception as exc:
        return {"lang": lang, "zodiac": zodiac, "status": "error", "error": type(exc).__name__}


def run(date: str, langs: list[str], secret: str, *, request: Callable = request_one,
        clock: Callable = time.monotonic, sleeper: Callable = time.sleep,
        jitter: Callable = random.uniform, budget: int = RUNTIME_BUDGET) -> dict[str, Any]:
    if not valid_date(date):
        raise ValueError("date must be YYYY-MM-DD")
    if not langs or any(lang not in LANGS for lang in langs):
        raise ValueError("langs must be selected from ko, en, ja")
    start = clock()
    results: dict[tuple[str, str], dict[str, Any]] = {}
    scheduled = [(lang, zodiac) for lang in dict.fromkeys(langs) for zodiac in ZODIACS]
    deferred = False
    for i, key in enumerate(scheduled):
        if clock() - start + REQUEST_TIMEOUT >= budget:
            deferred = True
            break
        lang, zodiac = key
        results[key] = request(date, lang, zodiac, secret)
        print(json.dumps({"pass": 1, **results[key]}, ensure_ascii=False), flush=True)
        if i + 1 < len(scheduled):
            delay = jitter(4, 8)
            if clock() - start + delay >= budget:
                deferred = True
                break
            sleeper(delay)
    # Retry only failed entries after five minutes; preserve successes and defer if
    # the hard budget cannot accommodate a full 120s request safely.
    failed = [key for key, result in results.items() if result.get("status") != "ok"]
    if failed:
        if clock() - start + RETRY_DELAY + REQUEST_TIMEOUT < budget:
            sleeper(RETRY_DELAY)
            for i, (lang, zodiac) in enumerate(failed):
                if clock() - start + REQUEST_TIMEOUT >= budget:
                    deferred = True
                    break
                results[(lang, zodiac)] = request(date, lang, zodiac, secret)
                print(json.dumps({"pass": 2, **results[(lang, zodiac)]}, ensure_ascii=False), flush=True)
                if i + 1 < len(failed):
                    delay = jitter(4, 8)
                    if clock() - start + delay + REQUEST_TIMEOUT >= budget:
                        deferred = True
                        break
                    sleeper(delay)
        else:
            deferred = True
    output = []
    for lang, zodiac in scheduled:
        result = results.get((lang, zodiac))
        output.append(result if result is not None else {"lang": lang, "zodiac": zodiac, "status": "error", "error": "deferred"})
    summary = summarize(output)
    summary.update({"date": date, "deferred": deferred, "results": output})
    return summary


def summarize(results: list[dict[str, Any]]) -> dict[str, Any]:
    ok = [r for r in results if r.get("status") == "ok"]
    failed = [r for r in results if r.get("status") != "ok"]
    models: Counter[str] = Counter()
    for result in ok:
        models[str(result.get("model") or ("cache" if result.get("cached") else "unknown"))] += 1
    exposed = [r for r in failed if r.get("error") == "deferred" or r.get("ai") is False or r.get("fallback") or r.get("source") == "fallback"]
    return {"total": len(results), "generated": len(ok), "failed": len(failed), "models": dict(models), "fallback_exposed": len(exposed)}


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--date", default=os.getenv("INPUT_DATE") or dt.datetime.now(dt.timezone(dt.timedelta(hours=9))).date().isoformat())
    parser.add_argument("--lang", action="append", dest="langs")
    parser.add_argument("--output", default="generation-results.json")
    args = parser.parse_args()
    langs = args.langs if args.langs is not None else list(LANGS)
    secret = os.environ.get("CRON_SECRET", "")
    if not secret:
        print("CRON_SECRET is required", file=sys.stderr)
        return 2
    try:
        result = run(args.date, langs, secret)
    except ValueError as exc:
        print(str(exc), file=sys.stderr)
        return 2
    with open(args.output, "w", encoding="utf-8") as f:
        json.dump(result, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print(json.dumps({k: v for k, v in result.items() if k != "results"}, ensure_ascii=False))
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as summary:
            summary.write(json.dumps(result, ensure_ascii=False, indent=2) + "\n")
    if result["failed"]:
        missing = ', '.join(f"{r['lang']}/{r['zodiac']}" for r in result['results'] if r.get('status') != 'ok')
        print(f"::error::AI 운세 {result['failed']}건 생성 실패/보류: {missing}. AI 캐시가 없으면 사이트에 고정 템플릿이 노출됩니다. 03:05/06:05 KST 예약 실행에서 누락분을 복구합니다.")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())

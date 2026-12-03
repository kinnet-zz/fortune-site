import json
import unittest
from unittest.mock import Mock

from scripts.generate_daily_horoscopes import parse_response, request_one, run, summarize


class Clock:
    def __init__(self):
        self.value = 0

    def now(self):
        return self.value

    def sleep(self, seconds):
        self.value += seconds


class RunnerTests(unittest.TestCase):
    def test_request_uses_browser_user_agent_and_single_sign_payload(self):
        response = Mock(status=200)
        response.read.return_value = json.dumps({"results": [{"lang": "ko", "zodiac": "aries", "status": "ok"}]}).encode()
        manager = Mock()
        manager.__enter__ = Mock(return_value=response)
        manager.__exit__ = Mock(return_value=False)
        opener = Mock(return_value=manager)
        result = request_one("2026-12-05", "ko", "aries", "test-secret", opener=opener)
        request = opener.call_args.args[0]
        self.assertEqual(request.get_header("User-agent"), "Mozilla/5.0")
        self.assertEqual(request.get_header("Authorization"), "Bearer test-secret")
        self.assertEqual(json.loads(request.data), {"date": "2026-12-05", "lang": "ko", "zodiac": "aries"})
        self.assertEqual(result["status"], "ok")

    def test_retries_only_failures_after_delay(self):
        clock = Clock()
        calls = []

        def request(date, lang, zodiac, secret):
            calls.append(zodiac)
            status = "error" if zodiac == "aries" and calls.count(zodiac) == 1 else "ok"
            return {"lang": lang, "zodiac": zodiac, "status": status, "model": "m1"}

        result = run("2026-12-05", ["ko"], "secret", request=request, clock=clock.now,
                     sleeper=clock.sleep, jitter=lambda *_: 0, budget=1000)
        self.assertEqual(len(calls), 13)
        self.assertEqual(calls[0], calls[-1])
        self.assertEqual(clock.value, 300)
        self.assertEqual((result["generated"], result["failed"]), (12, 0))

    def test_response_validation_http_and_malformed(self):
        self.assertEqual(parse_response(503, b"{}", "ko", "aries")["error"], "HTTP 503")
        self.assertEqual(parse_response(200, b"not-json", "ko", "aries")["error"], "malformed JSON")
        self.assertEqual(parse_response(200, b"{}", "ko", "aries")["error"], "invalid response shape")

    def test_budget_defers_safely(self):
        clock = Clock()
        calls = []

        def request(date, lang, zodiac, secret):
            calls.append(zodiac)
            clock.value += 10
            return {"lang": lang, "zodiac": zodiac, "status": "ok"}

        result = run("2026-12-05", ["ko"], "secret", request=request, clock=clock.now,
                     sleeper=clock.sleep, jitter=lambda *_: 0, budget=150)
        self.assertEqual(len(calls), 3)
        self.assertTrue(result["deferred"])
        self.assertEqual(result["failed"], 9)
        self.assertTrue(all(r["error"] == "deferred" for r in result["results"] if r["status"] != "ok"))

    def test_summary_model_counts_and_fallback(self):
        summary = summarize([
            {"status": "ok", "model": "gemini"},
            {"status": "ok", "cached": True},
            {"status": "error", "error": "upstream", "source": "fallback"},
            {"status": "error", "error": "deferred"},
        ])
        self.assertEqual(summary, {"total": 4, "generated": 2, "failed": 2,
                                   "models": {"gemini": 1, "cache": 1}, "fallback_exposed": 2})


if __name__ == "__main__":
    unittest.main()

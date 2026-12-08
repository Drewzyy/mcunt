"""MCAT Ascend live link for Anki.

Sends the card you are reviewing (ids, deck, tags) and the button you press to the
MCAT Ascend app on this computer. Read-only: it never changes scheduling, cards or
notes, and it never sends card text.
"""
import json
import threading
import time
import urllib.request

from aqt import gui_hooks, mw

_cfg = lambda: mw.addonManager.getConfig(__name__) or {}
_shown_at = {}


def _post(payload):
    cfg = _cfg()
    key = (cfg.get("key") or "").strip()
    if not key:
        return
    url = (cfg.get("url") or "http://127.0.0.1:4317").rstrip("/") + "/api/anki/live"
    req = urllib.request.Request(url, data=json.dumps(payload).encode(), method="POST",
                                 headers={"content-type": "application/json", "x-ascend-token": key})

    def send():
        try:
            urllib.request.urlopen(req, timeout=3).read()
        except Exception:
            pass  # app closed or wrong key: stay silent, never interrupt reviews

    threading.Thread(target=send, daemon=True).start()


def _card_info(card):
    try:
        deck = mw.col.decks.name(card.did)
    except Exception:
        deck = None
    try:
        tags = card.note().tags
    except Exception:
        tags = []
    return {"card_id": card.id, "note_id": card.nid, "deck": deck, "tags": list(tags)}


def on_question(card):
    _shown_at[card.id] = time.time()
    _post({"event": "shown", **_card_info(card)})


def on_answer(reviewer, card, ease):
    started = _shown_at.pop(card.id, None)
    ms = int((time.time() - started) * 1000) if started else None
    _post({"event": "answered", "ease": int(ease), "time_ms": ms, **_card_info(card)})


def on_state(new_state, old_state):
    if old_state == "review" and new_state != "review":
        _post({"event": "closed"})


gui_hooks.reviewer_did_show_question.append(on_question)
gui_hooks.reviewer_did_answer_card.append(on_answer)
gui_hooks.state_did_change.append(on_state)

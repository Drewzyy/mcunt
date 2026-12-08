# MCAT Ascend live link (Anki add-on)

Tells the MCAT Ascend app which card you are reviewing and which button you pressed, while you study.
It only sends ids, deck name, tags, the button (1-4) and seconds spent. No card text. It never changes
scheduling, cards or notes. If the app is closed, it does nothing.

You still need AnkiConnect for syncing history and adding cards. This add-on is the live part.

## Install

1. In Anki: Tools > Add-ons > View Files. That opens the addons21 folder.
2. Copy this whole `anki-addon` folder into it and rename it `mcat_ascend_live`.
   - Windows: `%APPDATA%\Anki2\addons21\mcat_ascend_live`
   - Mac: `~/Library/Application Support/Anki2/addons21/mcat_ascend_live`
3. Restart Anki.
4. Open MCAT Ascend > Anki. In "Studying now", press Copy key.
5. In Anki: Tools > Add-ons > MCAT Ascend live link > Config. Paste the key into `"key"`. Save.
6. Review a card. The Anki page in the app shows it within a few seconds.

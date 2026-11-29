# Armory: Spartan & Elite Customizer

A 3D military sci-fi armor customizer for Android, built for the **B130DL (Android 10)**. It runs on any Android 8.0+ phone.

> This is an unofficial fan project for personal use. It isn't affiliated with or endorsed by Microsoft, Xbox, or 343 Industries. All 3D models, item names, emblems, UI art and audio are original and generated in code. The app uses no game assets, logos or music.

## Install on the phone

1. Copy `dist/Armory-v1.8.apk` to the phone. You can download it from GitHub in the phone's browser, or copy it over USB.
2. Open the APK. If Android blocks it, allow the prompt: **Settings → Apps → Special app access → Install unknown apps → (your browser / Files app) → Allow**.
3. Launch **Armory**. It runs in landscape.

## How it plays

- **Two species tabs:** SPARTAN (armored super-soldier) and ELITE (tall alien warrior with digitigrade legs and glowing energy armor).
- **Slots.** Spartan: helmet, visor, chest, left and right shoulder, wrist, utility, knees. Elite: helmet, harness, shoulders, gauntlets, greaves, energy color, hide tone. Both species also have armor finish (including camo and patterned finishes), armor effect, 44 primary and secondary colors, and a two-layer emblem (32 icons, 28 shapes). Every gear category has 23 to 28 options.
- **Poses.** 20 Spartan poses and 15 Elite poses, all free. Each pose sets hand and foot positions and a two-bone solver bends the elbows and knees to match. The pose is saved with the character but doesn't count toward the credit reward.
- **Shop.** Locked items show a price. Tap a locked item to preview it on your character, then tap **PURCHASE** to unlock it with credits. Leaving a slot reverts anything you previewed but didn't buy.
- **Earning credits.** **SAVE** a custom character to earn **300 CR + 50 CR for every premium item equipped**. Each unique loadout pays out once, so re-saving an unchanged character pays nothing. Change something to earn again.
- **Rank.** Lifetime credits raise your rank from Recruit to General.
- **Loadouts.** Up to 30 saved characters, each with a thumbnail. Tap one to load it.
- **Options.** Music and sound effect toggles, graphics quality (Low / Medium / High), and a progress reset.
- **Controls.** Drag the character to rotate it and pinch to zoom. The Android back button closes menus.

Progress is stored on the device in the app's private storage. It survives restarts and app updates. Uninstalling the app erases it.

## Project layout

```
web/       3D app source (three.js, plain JS) + build script
  src/catalog.js   every item, price, color and rank
  src/state.js     credits, unlocks, saves (persisted via Android bridge)
  src/spartan.js   procedural Spartan model + armor pieces
  src/elite.js     procedural Elite model + armor pieces
  src/scene.js     renderer, lighting, platform, camera, armor effects
  src/poses.js     pose library + two-bone IK solver
  src/main.js      menus, shop, save/load flow
android/   Native wrapper (full-screen WebView + SharedPreferences storage)
dist/      Prebuilt, signed APK
```

## Building

```bash
cd web && npm install && npm run build     # bundles into android/app/src/main/assets/www
cd ../android && ./gradlew assembleRelease # needs the Android SDK (ANDROID_HOME or local.properties)
```

`npm run serve` (in `web/`) builds the app and serves it at http://localhost:8123 so you can try it in a desktop browser.

Every push also builds the APK through GitHub Actions (`.github/workflows/build-apk.yml`).

To tune the economy, edit the prices in `web/src/catalog.js` and the rewards in `web/src/state.js` (`SAVE_BASE_REWARD`, `SAVE_PREMIUM_BONUS`, starting credits).

## Blender models

Some armor is modelled in Blender (`blender/*.py`, run headless) instead of in code:

```bash
blender/make_models.sh   # needs Blender 4.2 (set BLENDER=/path/to/blender) and `npm install` in web/
cd web && npm run build  # embeds web/models/*.glb into the app bundle
```

The scripts build each piece from a sculpted base shell, an outer armor skin cut into plates with
front/side/top-view outlines, booleans for vents and slots, and bevels. They then bake ambient
occlusion into vertex colors and export glTF. `make_models.sh` meshopt-compresses the models, and the
app decodes them offline and swaps in its recolorable materials.

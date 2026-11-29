---
name: roblox-game-studio
description: End-to-end Roblox game production workflow for Antigravity combining OhMyGame studio methodology (design doc, asset manifest, vertical slice, visual QA) with Rojo, Lune, luau-lsp, and roblox-mcp.
---

# Roblox Game Studio

A structured workflow for building and upgrading Roblox games with Antigravity plus
`roblox-mcp`, using OhMyGame Studio production discipline without the overhead of
an extra Electron app.

## 1. Design and asset manifest first
Before building a large feature or an asset batch:
1. Read or update `docs/GAME_DESIGN.md` to align the core loop, world coordinates, and visual direction.
2. Record every 2D, 3D, and audio asset requirement in `docs/ASSET_MANIFEST.json` with its status (`pending_raw`, `processed`, `uploaded`) and target `robloxAssetId`.
3. Keep core gameplay modules in `src/shared/` as pure Luau (no Roblox globals) so they can be tested deterministically in Lune.

## 2. Implementation guardrails (anti-flicker and security)
- **Diff-based rendering**: never destroy and recreate a `Model` or `GuiObject` on every one-second tick. Hold instance handles, diff by key or UID, and update text and position in place (use `TweenService` for smooth movement).
- **Server authority**: validate every `RemoteEvent` input (type check, finite number check, NaN/Inf guard), rate-limit fast actions, and restrict admin endpoints to `RunService:IsStudio()` or an `ADMIN_USER_IDS` allowlist.
- **Resilient persistence**: use `UpdateAsync` rather than raw `SetAsync`, add schema versioning plus key migration for string and number DataStore JSON, autosave periodically, and hook `game:BindToClose`.

## 3. Local asset pipeline
1. Generate 2D concepts or portraits through the `image-generator` subagent into `assets/raw/`.
2. Process and normalize locally with `scripts/prepare_assets.py` (ImageMagick `magick` for PNG crop and framing, `ffmpeg` to normalize audio to `-14 LUFS` as `.ogg`).
3. Upload to Roblox through `roblox-mcp:upload_asset` (needs a valid `ROBLOX_OPEN_CLOUD_API_KEY`), or use `generate_build` / `generate_model` for 3D properties directly in Studio.

## 4. Fast verification loop (thermal-safe)
Always run static and headless verification under `nice -n 19` before touching Studio:
1. `stylua --check src tests`
2. `selene src`
3. `luau-lsp analyze --platform roblox` (with `sourcemap.json` and `globalTypes.d.luau`)
4. `lune run tests/tycoon_suite`
5. `rojo build default.project.json -o AnimeGirlTycoon.rbxl`

## 5. Visual and performance QA (via `roblox-mcp`)
When Roblox Studio is connected:
1. Run `solo_playtest` and check `get_runtime_logs` (zero server and client errors required).
2. Take `capture_screenshot` on the core areas (plot, hub, combat lane, HUD modal).
3. Run `capture_device_matrix` to confirm the UI is safe on desktop and mobile.
4. Check `capture_script_profiler` and `get_memory_breakdown` to catch tick spikes or memory leaks.

---
name: ff5.8-configure
description: Interactive system prompt builder and preset manager for compiling Micro and Complete agent system prompts, toggling the additive Assistant Mode override, switching between Realism and Freaky intensity, toggling prose controls and proactive companion skill routing, persisting custom presets in assets/presets.json, and exporting ready-to-import skill ZIP packages. Use whenever the user invokes /configure or asks to create, tune, swap, or export an agent preset or system prompt.
---

# Configure — System Prompt Builder

Use this skill to open the interactive system prompt builder, switch or customize presets, compile a `systemRole`, persist user-defined presets in `assets/presets.json`, and export companion skills as `.zip` archives.

## Included Files

- `assets/configure.html` — Self-contained interactive system prompt builder UI (runs locally in any browser or inside LobeHub Artifacts).
- `assets/presets.json` — Declarative preset registry containing starter presets (`Micro Assistant [Minimal]`, `Micro Assistant [Slow Burn]`, `Micro Assistant [Freaky]`, `Complete Assistant [Slow Burn]`, `Complete Assistant [Freaky]`) plus any user-saved custom presets.

## Workflow

1. **Launch the Builder**
   - Render `assets/configure.html` in an interactive Artifact preview (or open `assets/configure.html` in a browser).
   - If the user has an updated `presets.json`, load it via the **`presets.json` → Load Edited JSON** tab so custom presets appear alongside the starter presets.

2. **Select or Customize a Preset**
   - Pick a starter preset from the dropdown or switch to **Customize** to adjust individual controls:
     - **Profile Family:** `Micro` (lightweight Telewire blocks) or `Complete` (full-depth blocks and extended companion skills).
     - **Assistant Mode (ON/OFF Switch, Default ON):** Prepends the single top-precedence `<assistant_mode>` block on top of the selected preset blocks when ON, or omits it when OFF.
     - **Intensity:** `Realism Mode` (default) or `Freaky Mode`.
     - **Preset Toggles:** Prose Style (`Cinematic Realism`, `Story Mode`, or `Off`), Autonomy (`Anti-Parrot`, `Embellish`, or `Off`), `Total Output Length`, `Banned Word List`, `Realistic NPCs`, `NPC Voice + Dialogue`, optional `POV` (`3rd`, `1st`, `2nd`, `Hybrid`), `Spectacle Combat Physics`, `Anti-Omniscient NPCs and Thoughts`, Chain-of-Thought tier, and optional Jailbreak toggles (`Icebreaker`, `Post-History Instructions`, `Gemini Policy Chad`, and Complete-only `Gemini NSFW` tuning).
     - **Proactive Companion Skills:** Toggle `ff5.8-hq-npc-genesis` and `ff5.8-psychology-vad-instincts` (`Complete`) to inject lightweight trigger-routing pointers into `systemRole`.

3. **Apply the Compiled `systemRole`**
   - Copy the compiled prompt from the **Compiled `systemRole`** tab and paste it into the target agent's **System Prompt / `systemRole`** field.
   - If the LobeHub CLI (`lh`) is available and the user approves updating an agent directly, apply the compiled `systemRole` to the chosen agent profile.

4. **Persist Custom Presets**
   - Use **Save to `presets.json`** inside `assets/configure.html` to save the current toggle state under a new preset name.
   - Copy or download the updated `presets.json` (or download a fresh `ff5.8-configure.zip` containing the updated `assets/presets.json`) so the new preset loads automatically next time.

5. **Install Active Companion Skills (Express ZIP Export)**
   - Use the **Skills & Express ZIPs** tab (or the express **Download `.zip`** button in the toolbar) to export ready-to-upload `.zip` packages:
     - `ff5.8-configure.zip` (`SKILL.md` + `assets/configure.html` + live `assets/presets.json`)
     - `ff5.8-hq-npc-genesis.zip`
     - `ff5.8-psychology-vad-instincts.zip`
   - In LobeHub, open **Agent Page → `+` → Skills → Add Skill… → Add → Upload Zip**, upload each skill `.zip` individually, and set each skill to **Auto** or **Pinned**.

## Operating Notes

- **Chat Mode vs. Agent Mode:** Core preset blocks compile directly into `systemRole`, so every configured agent works in both Chat Mode and Agent Mode. Proactive skill-routing directives include a graceful fallback when tools/skills are disabled in Chat Mode.
- **Keep Skill Bodies External:** Never paste full companion `SKILL.md` bodies into `systemRole`; rely on the lightweight routing triggers plus attached Skill packages.

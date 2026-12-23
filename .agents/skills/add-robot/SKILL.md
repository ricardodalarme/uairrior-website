---
name: add-robot
description: Add a robot, or a photo to an existing robot, on the Uai!rrior site. Use when the team has a new robot or new robot pictures.
---

1. Put the photo (landscape, at least 840px wide, WebP preferred) in `src/assets/images/robots/<id>.webp`.
   `<id>` is the name in lowercase with hyphens, for example `black-dragon`.
2. To add a photo to an existing robot, set `"photo": "../../assets/images/robots/<id>.webp"` in
   `src/content/robots/<id>.json` and stop here. Retired robots without a photo show a placeholder.
3. For a new robot, create `src/content/robots/<id>.json`:

```json
{
  "name": "Example",
  "group": "combat",
  "order": 100,
  "hasPage": true,
  "weightClass": { "en": "Beetleweight (1.36kg)", "pt": "Beetleweight (1,36kg)" },
  "year": "2027",
  "category": { "en": "Beetleweight (3lb)", "pt": "Beetleweight (1,36kg)" },
  "type": { "en": "Vertical spinner", "pt": "Vertical spinner" },
  "photo": "../../assets/images/robots/example.webp",
  "videos": ["https://www.youtube.com/watch?v=VIDEO_ID"],
  "story": {
    "en": [{ "type": "paragraph", "text": "How it was built." }],
    "pt": [{ "type": "paragraph", "text": "Como foi construído." }]
  },
  "achievements": [{ "year": "2027", "competition": "Winter Challenge", "position": "1º" }]
}
```

`group` is `combat`, `hockey`, `autonomous` or `retired`. `order` sorts the list. With `"hasPage": false` the card
has no link. `hero` (optional) is a different image for the robot's own page.

4. Run the `verify-before-commit` skill and look at `/robots/` and `/pt/robos/`.

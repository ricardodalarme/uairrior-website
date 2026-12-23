---
name: add-member
description: Add, update or remove a team member on the Uai!rrior site. Use when someone joins or leaves the team.
---

1. Ask the person for permission to publish their name and photo.
2. Put the photo (landscape, 3:2) in `src/assets/images/members/<id>.webp`.
3. Create `src/content/members/<id>.json`:

```json
{
  "name": "Nickname",
  "area": "electronics",
  "joined": 2027,
  "order": 100,
  "photo": "../../assets/images/members/nickname.webp"
}
```

`area` is `management`, `electronics` or `mechanics`. `name` and `photo` are optional.

4. To remove someone, delete their JSON file and their photo.
5. Run the `verify-before-commit` skill and look at `/members/` and `/pt/membros/`.

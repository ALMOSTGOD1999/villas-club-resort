> [!IMPORTANT]
> Avoid rewriting published git history — force pushing, or rebasing/amending/squashing commits that are already pushed — as it rewrites remote history and the user will likely lose their project history. Keep the connected branch in a working state.

## Architecture
- Keep six content routes (home, stay, dining, celebrations, gallery, contact) inside a shared ResortShell so navigation and enquiries stay consistent.
- Store verified resort inventory and asset pointers in a browser-safe resort-data module; generated event illustrations must remain distinct from the authentic resort gallery.
- Enquiries prepare email drafts and provide direct telephone links rather than claiming a reservation or delivery, preserving the source site's phone/email booking model.
- Use a session-scoped, skippable welcome sequence with reduced-motion support so introductory animation never blocks repeat visits or navigation.

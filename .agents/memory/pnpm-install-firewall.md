---
name: Focused workspace installs
description: Package downloads for unrelated workspace projects can block a full install.
---

When a full workspace install fails on a package needed only by an unrelated project, install the target app and its dependency closure with pnpm filters before changing dependency versions.

**Why:** Imported workspaces can contain unrelated artifacts with packages the firewall currently rejects; the target app may still install and run without them.

**How to apply:** Use a filtered install for the requested artifact and its dependencies when full installation is blocked by unrelated packages. Upgrade a dependency only when its own download is the blocker.

---
'@hashicorp/platform-remark-plugins': patch
---

fix: restrict `@include` in include-markdown to files inside `resolveFrom` (or the working directory when it is not set), including after symlink resolution

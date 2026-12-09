---
"@kontent-ai/delivery-sdk-model-generator": minor
---

Generated code that lists environment entities now follows codename order instead of the order the Management API returned them in: the codename tuples and maps in `system/main.system.ts`, and the content types and elements overviews. When two content types share an element codename, the elements overview now describes the element from the content type with the lowest codename. Expect a one-time reorder of these files when you regenerate.

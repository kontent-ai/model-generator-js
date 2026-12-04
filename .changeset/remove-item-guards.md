---
"@kontent-ai/delivery-sdk-model-generator": major
---

Content type item guards (`isMovieItem`) and snippet guards (`isSEOMetadataSnippet`) are no longer generated. Use the delivery SDK's `isContentItemOfType(item, "movie")` and `isContentItemWithSnippet(item, "seo_metadata")` instead. Codename type guards (`isMovieCodename` and similar) are still generated.

---
"@tsdoctor/model": patch
---

## Documentation

* Fixed TSDoc comments whose `{@link}` references to `export * as` namespace members could not be resolved, so generated API documentation no longer carries broken links for them

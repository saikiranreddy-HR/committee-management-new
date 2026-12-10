## What and why

Requirement ID and document section:

## TDD evidence

- [ ] RED: link to the run where the new tests failed first
- [ ] GREEN: link to the run where they pass
- [ ] No .skip / .only added
- [ ] docs/invariants.md updated only for invariants this PR proves

## Safety checklist

- [ ] No service-role key reaches the browser
- [ ] Money stays BIGINT minor units, no float maths
- [ ] No direct financial table writes from the web app
- [ ] Entity count still 43, or manifest updated with justification
- [ ] A permission denial path is tested

---
name: todo-ui-feature
description: Add or update user-facing controls in this ToDo app, such as task filters, sorting, or editing controls.
---

# ToDo UI feature checklist

1. Inspect the task template, current event handlers, and status text. Identify which existing controls the feature affects.
2. Define what the user sees by default, what each new control changes, and what happens when the result is empty.
3. Use the existing task rows and checkboxes as the source of truth where possible. For a view-only feature like filtering, hide or show rows without recreating them or changing their completion state.
4. After adding, completing, reopening, or deleting a task, refresh any affected view and status together. If the focused row disappears, move focus to a visible control.
5. On localhost, try the default view, each new control, and the empty result. With the feature active, exercise the existing task actions and check that keyboard focus stays visible.
6. Report the behavior you verified and give the learner one quick check to repeat.

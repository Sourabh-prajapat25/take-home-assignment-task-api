# Bug Report

## Bug 1: Incorrect Pagination Offset

### Location
src/services/taskService.js

### Expected Behavior
When requesting page 1 with limit 10, the API should return the first 10 tasks.

### Actual Behavior
The implementation calculated:

offset = page * limit

For page=1 and limit=10, the offset became 10, skipping the first page.

### Root Cause
The offset calculation should be:

(page - 1) * limit

### Fix
Updated the pagination logic to use the correct offset calculation and added tests for page 1 and page 2.

---

## Bug 2: Completing a Task Resets Priority

### Location
src/services/taskService.js

### Expected Behavior
Completing a task should preserve its existing priority.

### Actual Behavior
The implementation changes every completed task's priority to "medium".

### Root Cause
The completeTask() function overwrites the priority field.

### Suggested Fix
Keep the existing priority instead of assigning a new value.

---

## Bug 3: Status Filtering Uses Partial Matching

### Location
src/services/taskService.js

### Expected Behavior
Status filtering should use exact matching.

### Actual Behavior
The implementation uses:

status.includes(...)

which may match unintended values.

### Suggested Fix
Replace includes() with strict equality (===).
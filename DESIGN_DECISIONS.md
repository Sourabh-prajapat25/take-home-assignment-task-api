# Design Decisions

## Assignment Endpoint

Implemented:

PATCH /tasks/:id/assign

### Validation

- assignee is required
- assignee must be a string
- assignee cannot be empty

### Response

Returns the updated task after assignment.

### Error Handling

- 400 for invalid input
- 404 when the task does not exist

### Reassignment

The implementation allows reassignment by updating the assignee field. This keeps the endpoint simple and flexible for future frontend clients.

---

## Testing Strategy

The project contains:

- Unit tests for service layer
- Integration tests for API routes
- Happy path tests
- Validation tests
- Error handling tests
- Edge cases

Coverage exceeds the assignment requirement of 80%.
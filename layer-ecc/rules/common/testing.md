# Testing Requirements

## Scope and Coverage Target: 80%

Apply full TDD and the 80% coverage target to new features, non-trivial modules, and critical paths (auth, money, data mutations). For small or targeted bug fixes, verify with the existing suite or leave a runnable check (`assert`, focused unit test, or `curl`) without forcing E2E ceremony.

Test Types (proportional to scope):
1. **Unit Tests** - Individual functions, utilities, components
2. **Integration Tests** - API endpoints, database operations
3. **E2E Tests** - Critical user flows when requested or in CI (framework chosen per language)

## Test-Driven Development

Workflow for new features and non-trivial changes:
1. Write test first (RED)
2. Run test - it should FAIL
3. Write minimal implementation (GREEN)
4. Run test - it should PASS
5. Refactor (IMPROVE)
6. Verify coverage (80%+ on new or critical modules)

## Troubleshooting Test Failures

1. Use **tdd-guide** (Claude Code) or follow these steps directly
2. Check test isolation
3. Verify mocks are correct
4. Fix implementation, not tests (unless tests are wrong)

## Agent Support

- **tdd-guide** (Claude Code only; see [agents.md](./agents.md) for other runtimes) - enforces write-tests-first for new features

## Test Structure (AAA Pattern)

Prefer Arrange-Act-Assert structure for tests:

```typescript
test('calculates similarity correctly', () => {
  // Arrange
  const vector1 = [1, 0, 0]
  const vector2 = [0, 1, 0]

  // Act
  const similarity = calculateCosineSimilarity(vector1, vector2)

  // Assert
  expect(similarity).toBe(0)
})
```

### Test Naming

Use descriptive names that explain the behavior under test:

```typescript
test('returns empty array when no markets match query', () => {})
test('throws error when API key is missing', () => {})
test('falls back to substring search when Redis is unavailable', () => {})
```

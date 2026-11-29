---
paths:
  - "**/*.py"
  - "**/*.pyi"
---
# Python Coding Style

> This file extends [common/coding-style.md](../common/coding-style.md) with Python specific content.

## Standards

- Follow **PEP 8** conventions
- Use **type annotations** on all function signatures

## Immutability

Prefer immutable data structures:

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class User:
    name: str
    email: str

from typing import NamedTuple

class Point(NamedTuple):
    x: float
    y: float
```

## Formatting

- **black** for code formatting
- **isort** for import sorting
- **ruff** for linting

## Reference

See skill: `python-patterns` for comprehensive Python idioms and patterns.

## Naming

Follow PEP 8:

- `snake_case` for modules, functions, methods, and variables
- `PascalCase` for classes and type aliases
- `UPPER_SNAKE_CASE` for module-level constants
- `_leading_underscore` for internal helpers, `__double` only for name mangling
- No `get_` prefix when the name already says it (`user.email`, not `get_user_email()` for a plain attribute)
- Public functions carry full type annotations

# Skill: Create Screen Object

1. Create `src/screens/<Name>Screen.ts` extending `BaseScreen`.
2. Define `protected readonly screenId = '<Name>-screen'`.
3. Wrap all interactions with `tapById`, `typeById`, `getTextById`, and `dismissAlert`.
4. Add unit tests for any new helper or Zod schema in `tests/unit/`.

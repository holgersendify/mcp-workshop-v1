# Exercise 2.1: Error Handling

Learn how to handle errors in MCP tools.

## Instructions

Open `src/index.ts` and implement error handling:

1. Throw an error if `secondNumber` is negative
2. **Bonus**: Use the `invariant` function from `@epic-web/invariant`

## About invariant

The `invariant` function throws an error if a condition is false:

```typescript
import { invariant } from "@epic-web/invariant";

invariant(condition, "Error message if condition is false");
```

## Test Your Server

```bash
npm run ex2.1
```

1. Click **Connect**
2. Go to **Tools** tab
3. Call **add** with `firstNumber: 5`, `secondNumber: 3` → should work
4. Call **add** with `firstNumber: 5`, `secondNumber: -1` → should error

## Success Criteria

- Adding positive numbers works normally
- Adding with a negative second number returns an error

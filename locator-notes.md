# Playwright Locator Notes (JavaScript)

## 1. What is a Locator?
- A locator identifies one or more elements on a page.
- It is the primary API for interacting with elements in Playwright.
- Locators are lazy: they are resolved only when an action ors assertion run.

## 2. Locator APIs in Playwright

### 2.1 `page.locator(selector)`
- Use when you want a CSS selector or more advanced selector syntax.
- Example: `const button = page.locator('button.submit');`

### 2.2 `page.getByRole(role, options)`
- Use accessible roles for stable locators.
- Example: `page.getByRole('button', { name: 'Submit' })`
- Works well for buttons, links, headings, checkboxes, radios, etc.

### 2.3 `page.getByText(text, options)`
- Selects element by visible text.
- Example: `page.getByText('Sign in')`
- Can match partial text via `exact: false`.

### 2.4 `page.getByLabel(label)`
- Good for form inputs linked with labels.
- Example: `page.getByLabel('Username')`

### 2.5 `page.getByPlaceholder(placeholder)`
- Useful for input fields with placeholder text.
- Example: `page.getByPlaceholder('Search')`

### 2.6 `page.getByTestId(testId)`
- Use when your app provides data-testids.
- Example: `page.getByTestId('login-button')`
- Best practice: use `data-testid` only for tests, not visual styling.

## 3. Locator combinations and chaining

### 3.1 `locator.filter()`
- Narrow down results based on nested content.
- Example: `page.locator('div.card').filter({ hasText: 'JavaScript' })`

### 3.2 `locator.first()`, `locator.last()`, `locator.nth(index)`
- Choose specific elements from a group.
- Example: `page.locator('li').first()`

### 3.3 Locator chaining
- Build complex selectors step by step.
- Example:
  ```js
  const card = page.locator('.product-card').filter({ hasText: 'Playwright' });
  await card.getByRole('button', { name: 'Buy now' }).click();
  ```

## 4. Selector types

### 4.1 CSS selectors
- Example: `page.locator('#menu .item.active')`
- Works for classes, IDs, attributes, sibling selectors.

### 4.2 Text selectors
- Example: `page.locator('text=Learn more')`
- Useful for simple text matches.

### 4.3 XPath selectors
- Example: `page.locator('//button[text()="Save"]')`
- XPath is supported by Playwright but usually used when CSS or accessible selectors are not enough.
- XPath can target nodes by structure, relationships, text, and attributes.

#### 4.3.1 Absolute vs Relative XPath
- Absolute XPath starts from the document root and uses a full path.
  - Example: `page.locator('/html/body/div[2]/button')`
  - Fragile: breaks when page structure changes.
- Relative XPath starts from anywhere in the document using `//`.
  - Example: `page.locator('//button[@type="submit"]')`
  - Preferred over absolute when using XPath.

#### 4.3.2 Attribute-based XPath
- Match elements by attribute values.
- Example: `page.locator('//input[@name="email"]')`
- Use contains() for partial matches:
  - `page.locator('//a[contains(@href, "login")]')`
- Match multiple attributes:
  - `page.locator('//button[@type="submit" and @disabled]')`

#### 4.3.3 Text-based XPath
- Match elements by exact text:
  - `page.locator('//button[text()="Save"]')`
- Match partial text with `contains()`:
  - `page.locator('//button[contains(normalize-space(.), "Save")]')`
- Use `normalize-space()` to ignore surrounding whitespace.

#### 4.3.4 XPath axes and relationships
- Select children or descendants:
  - Child: `page.locator('//div[@class="card"]/h2')`
  - Descendant: `page.locator('//div[@class="card"]//a')`
- Use parent and ancestor axes:
  - `page.locator('//span[text()="Price"]/ancestor::div[1]')`
- Sibling relationships:
  - Following sibling: `page.locator('//label[text()="Username"]/following-sibling::input')`
  - Preceding sibling: `page.locator('//label[text()="Password"]/preceding-sibling::span')`

#### 4.3.5 XPath functions and operators
- `contains()`: partial match for text or attributes.
- `starts-with()`: prefix matching.
- `text()`: exact text comparisons.
- `normalize-space()`: trims whitespace for text matching.
- `and`, `or`: combine conditions.

#### 4.3.6 When to use XPath
- Use XPath when CSS selectors cannot express the relationship or text-based conditions needed.
- Prefer XPath for deep nested structures, complex sibling relationships, or precise text matching.
- Use accessible selectors first, then CSS, then XPath as a fallback.

### 4.4 `:has-text()` and `:has()`
- Powerful selector syntax for nested elements.
- Example: `page.locator('button:has-text("Continue")')`
- Example: `page.locator('div:has(a[href="/login"])')`

## 5. Best practices for locators
- Prefer accessible selectors first (`getByRole`, `getByLabel`, `getByText`).
- Use `data-testid` when there is no stable accessible selector.
- Avoid overly specific CSS paths that break if layout changes.
- Keep locators readable and maintainable.
- Use `page.locator()` with a meaningful selector name.

## 6. Common locator methods
- `click()`
- `fill()`
- `type()`
- `press()`
- `check()` / `uncheck()`
- `selectOption()`
- `hover()`
- `scrollIntoViewIfNeeded()`
- `count()`
- `isVisible()` / `isHidden()`

## 7. Example locator patterns

### 7.1 Button using role
```js
await page.getByRole('button', { name: 'Submit' }).click();
```

### 7.2 Input using label
```js
await page.getByLabel('Email').fill('user@example.com');
```

### 7.3 Card with text filter
```js
const card = page.locator('.product-card').filter({ hasText: 'Playwright' });
await expect(card).toBeVisible();
```

### 7.4 Nested element inside container
```js
await page.locator('.sidebar').getByRole('link', { name: 'Docs' }).click();
```

## 8. When to use `locator` vs `page.getBy...`
- `page.getBy...` methods are recommended for accessibility-aware stable selectors.
- `page.locator()` is ideal for advanced custom selectors and chaining.
- Use a combination depending on page structure.

## 9. Summary
- Locators are the foundation of Playwright automation.
- Use accessible selectors and `data-testid` where needed.
- Chain and filter locators to keep tests robust.
- Validate with assertions like `toBeVisible()`, `toHaveText()`, and `toHaveCount()`.

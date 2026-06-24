**Input** — single-line text field with optional label, icons, helper/error text.

```jsx
<Input label="Document name" placeholder="Untitled.pdf" />
<Input leadingIcon={<i data-lucide="search" />} placeholder="Search in document" />
<Input label="Email" error helperText="Enter a valid email" />
```

Focus shows an emerald ring. `error` turns the border + helper red. Sizes `sm | md | lg`.

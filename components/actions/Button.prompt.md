**Button** — the primary tap/click action; one emerald `primary` per screen, everything else `secondary`/`ghost`.

```jsx
<Button variant="primary" size="lg" fullWidth>Open document</Button>
<Button variant="secondary" leadingIcon={<i data-lucide="share" />}>Share</Button>
<Button variant="ghost" size="sm">Cancel</Button>
<Button variant="danger">Delete</Button>
```

Variants: `primary` (emerald fill), `secondary` (bordered, neutral), `ghost` (transparent), `danger` (red). Sizes `sm | md | lg`. Hover darkens the fill / strengthens the border; press scales to 0.97. Pass `leadingIcon`/`trailingIcon` as Lucide `<i data-lucide>` nodes.

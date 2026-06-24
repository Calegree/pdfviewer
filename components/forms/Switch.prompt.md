**Switch** — instant-apply on/off toggle for settings (dark mode, continuous scroll).

```jsx
<Switch checked={dark} onChange={setDark} label="Dark theme" />
```

Emerald track when on, knob slides with an ease-out. `onChange` receives `(checked, event)`.

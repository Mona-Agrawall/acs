/* ============================================
   ACS - Shared Tailwind Config
   Loaded by all pages for consistent design tokens
   ============================================ */
tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "surface-container": "#1c2026",
                "surface": "#10141a",
                "outline-variant": "#414753",
                "primary-container": "#418fff",
                "primary": "#aac7ff",
                "on-primary": "#002f65",
                "surface-container-lowest": "#0a0e14",
                "background": "#10141a",
                "surface-variant": "#31353c",
                "surface-container-highest": "#31353c",
                "on-surface": "#dfe2eb",
                "on-surface-variant": "#c1c6d6",
                "surface-container-high": "#262a31",
                "surface-bright": "#353940",
                "error": "#ffb4ab",
                "error-container": "#93000a",
                "surface-container-low": "#181c22",
                "outline": "#8b919f",
                "on-error-container": "#ffdad6",
                "on-primary-fixed": "#001b3e",
                "accent-safe": "#2EA043",
                "accent-critical": "#F85149",
                "accent-warning": "#D29922"
            },
            fontFamily: {
                "headline": ["Inter", "sans-serif"],
                "body": ["Inter", "sans-serif"],
                "mono": ["JetBrains Mono", "monospace"]
            },
            borderRadius: {
                "DEFAULT": "2px",
                "lg": "2px",
                "xl": "2px",
                "full": "9999px"
            },
        },
    },
}

---
title: "Next.js Tips"
date: "2024-06-15"
description: "Tips and tricks for Next.js projects."
---

# Next.js Tips

Here are some tips for working with Next.js:

- Use the App Router for new projects.
- Leverage server components for performance.
- Use dynamic routing for blogs and docs.

# 🌄 Project Image Display Component (Next.js + Tailwind CSS)

This component displays a project image using Next.js's `<Image />` with Tailwind CSS for clean transitions and hover effects.

## ✨ Features

- Maintains `aspect-video` ratio.
- Anchored to **left** so cropping occurs only from the **right**.
- Stylish grayscale hover effect.
- Smooth scaling and transitions.

---

## 📦 Code Snippet

```tsx
<div className="aspect-video w-full overflow-hidden bg-[#232323] border border-[#575757] transition-transform duration-300 ease-in-out hover:scale-110 shadow-xl shadow-black/50">
  <Image
    src={project.image} // Ensure this is a valid public path or imported static file
    alt={project.title}
    width={380}
    height={180}
    className="h-full w-full object-cover object-left grayscale hover:grayscale-0 transition-all duration-500 drop-shadow-lg"
  />
</div>
```


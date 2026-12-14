<div align="center">

# TanStack Query Playground

A hands-on React project exploring **TanStack Query (React Query)** for fetching, caching, and updating server state.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-v5-FF4154?logo=reactquery&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

[Live Demo](#) · [Report a Bug](https://github.com/parthsawang/Tanstack-Query/issues) · [Request a Feature](https://github.com/parthsawang/Tanstack-Query/issues)

</div>

---

## Table of Contents

- [About the Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Usage Examples](#usage-examples)
- [Key Concepts](#key-concepts)
- [Scripts](#scripts)
- [Screenshots](#screenshots)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [Resources](#resources)
- [License](#license)
- [Author](#author)

---

## About the Project

This repository demonstrates how to use [TanStack Query](https://tanstack.com/query/latest) to manage asynchronous server state in React applications. It covers the core patterns you need in real projects: queries, mutations, caching, invalidation, pagination, and more.

**Why TanStack Query?**

- Removes boilerplate `useEffect` + `useState` fetching code
- Caches responses and avoids duplicate network requests
- Keeps UI in sync with the server through background refetching
- Gives built-in loading, error, and success states

---

## Features

- ✅ Fetching data with `useQuery`
- ✅ Creating, updating, and deleting data with `useMutation`
- ✅ Automatic caching and background refetching
- ✅ Query invalidation after mutations
- ✅ Loading and error state handling
- ✅ Pagination / infinite scroll
- ✅ React Query Devtools integration

> Edit this list to match what your project actually implements.

---

## Tech Stack

| Category        | Technology                                      |
| --------------- | ----------------------------------------------- |
| Framework       | [React](https://react.dev/)                     |
| Build Tool      | [Vite](https://vitejs.dev/)                     |
| Data Fetching   | [TanStack Query](https://tanstack.com/query)    |
| HTTP Client     | Fetch API / [Axios](https://axios-http.com/)    |
| Styling         | CSS / Tailwind CSS                              |
| Mock API        | [JSONPlaceholder](https://jsonplaceholder.typicode.com/) |

---

## Project Structure

```bash
Tanstack-Query/
├── public/
├── src/
│   ├── api/              # API functions (fetchPosts, createPost, ...)
│   ├── components/       # Reusable UI components
│   ├── hooks/            # Custom hooks wrapping useQuery / useMutation
│   ├── pages/            # Page-level components
│   ├── App.jsx           # Root component
│   ├── main.jsx          # Entry point + QueryClientProvider
│   └── index.css
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

> Update the tree to match your real folders.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm, yarn, or pnpm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/parthsawang/Tanstack-Query.git

# 2. Move into the project folder
cd Tanstack-Query

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## Usage Examples

### 1. Setting up the QueryClient

```jsx
// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import App from "./App";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <App />
    <ReactQueryDevtools initialIsOpen={false} />
  </QueryClientProvider>
);
```

### 2. Fetching data with `useQuery`

```jsx
import { useQuery } from "@tanstack/react-query";

const fetchPosts = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
};

export default function Posts() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return (
    <ul>
      {data.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
```

### 3. Updating data with `useMutation`

```jsx
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function AddPost() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (newPost) =>
      fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        body: JSON.stringify(newPost),
        headers: { "Content-Type": "application/json" },
      }).then((res) => res.json()),
    onSuccess: () => {
      // Refetch the posts list after a successful mutation
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  return (
    <button
      onClick={() => mutation.mutate({ title: "Hello", body: "World", userId: 1 })}
      disabled={mutation.isPending}
    >
      {mutation.isPending ? "Adding..." : "Add Post"}
    </button>
  );
}
```

---

## Key Concepts

| Concept            | Description                                                                 |
| ------------------ | --------------------------------------------------------------------------- |
| **Query Key**      | Unique identifier for cached data, e.g. `["posts", postId]`                 |
| **Stale Time**     | How long data is considered fresh before a background refetch is allowed   |
| **Cache Time (gcTime)** | How long unused data stays in memory before garbage collection         |
| **Invalidation**   | Marks cached data as outdated so it gets refetched                          |
| **Mutations**      | Used to create, update, or delete server data                               |

---

## Scripts

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Start the development server      |
| `npm run build`   | Create a production build         |
| `npm run preview` | Preview the production build      |
| `npm run lint`    | Run ESLint                        |

---

## Screenshots

<!-- Add screenshots to a /screenshots folder and link them here -->

| Home | Details |
| ---- | ------- |
| ![Home](./screenshots/home.png) | ![Details](./screenshots/details.png) |

---

## Roadmap

- [x] Basic data fetching with `useQuery`
- [x] Mutations with cache invalidation
- [ ] Optimistic updates
- [ ] Infinite queries
- [ ] Prefetching
- [ ] TypeScript migration

---

## Contributing

Contributions are welcome!

1. Fork the project
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m "Add amazing feature"`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## Resources

- [TanStack Query Docs](https://tanstack.com/query/latest/docs/framework/react/overview)
- [React Documentation](https://react.dev/)
- [TanStack Query GitHub](https://github.com/TanStack/query)

---

## License

Distributed under the MIT License. See `LICENSE` for more information.

---

## Author

**Parth Sawang**

- GitHub: [@parthsawang](https://github.com/parthsawang)

⭐ If you found this project helpful, consider giving it a star!
# TanStack Query (React): Overview

Summary of the official [Overview page](https://tanstack.com/query/latest/docs/framework/react/overview) for TanStack Query v5 (formerly known as React Query).

---

## 1. Definition

TanStack Query is a library for **fetching, caching, synchronizing, and updating server state** in web applications. The docs describe it as the "missing data-fetching library" for the web: most frameworks give you no standard way to handle remote data, and Query fills that gap.

---

## 2. Motivation: The Problem It Solves

Most frameworks have no opinionated, complete way to fetch and update data. Developers usually end up in one of two places:

- building a meta-framework with fixed data-fetching rules, or
- inventing their own approach by mixing component state, side effects, and general-purpose state libraries.

### Server state vs. client state

Traditional state libraries suit **client state**, but **server state** behaves differently. It:

- lives remotely, in a place you may not own or control
- needs asynchronous APIs to read and write
- is shared, so other people can change it without you knowing
- can go out of date in your app if you are not careful

### Challenges that follow from this

- Caching (the docs call it possibly the hardest thing in programming)
- Deduplicating identical requests into one
- Refreshing stale data in the background
- Knowing when data is stale
- Reflecting updates as quickly as possible
- Performance work such as pagination and lazy loading
- Memory management and garbage collection of server state
- Memoizing results with structural sharing

TanStack Query handles these out of the box with zero configuration, and you can customize it as your app grows.

---

## 3. Benefits

| Benefit | What it means |
|---|---|
| Less code | Replaces many lines of hand-written, often misunderstood fetching logic with a few lines of Query |
| Maintainability | New features are easier because new server-data sources are simple to wire up |
| Better UX | The app feels faster and more responsive to end users |
| Efficiency | Can save bandwidth and improve memory performance |

---

## 4. Basic Example (React)

The overview's example fetches GitHub stats for the TanStack Query repo.

```tsx
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query'

const queryClient = new QueryClient()

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Example />
    </QueryClientProvider>
  )
}

function Example() {
  const { isPending, error, data } = useQuery({
    queryKey: ['repoData'],
    queryFn: async () => {
      const response = await fetch(
        'https://api.github.com/repos/TanStack/query',
      )
      if (!response.ok) throw new Error('Failed to fetch repo data')
      return response.json()
    },
  })

  if (isPending) return 'Loading...'
  if (error) return 'An error has occurred: ' + error.message

  return (
    <div>
      <h1>{data.name}</h1>
      <p>{data.description}</p>
      <strong>👀 {data.subscribers_count}</strong>{' '}
      <strong>✨ {data.stargazers_count}</strong>{' '}
      <strong>🍴 {data.forks_count}</strong>
    </div>
  )
}
```

### What the code shows

1. **`QueryClient`** creates the cache that holds all query data.
2. **`QueryClientProvider`** makes that cache available to every component below it.
3. **`useQuery`** takes two things:
   - `queryKey`: a unique identifier for the data in the cache
   - `queryFn`: an async function that fetches the data
4. **`isPending`, `error`, `data`** are the states you render for loading, failure, and success.

---

## 5. When to Use It

**Good fit**
- Any React app that reads or writes data through an API
- Apps where data is shared across many components
- Apps that need caching, background refresh, pagination, or optimistic updates

**Not the right tool for**
- Purely local UI state (toggles, modals, form drafts). Use component state or a client-state library instead.

---

## 6. Getting Started Pages (docs sidebar)

| Page | Purpose |
|---|---|
| [Overview](https://tanstack.com/query/latest/docs/framework/react/overview) | The page summarized here |
| [Installation](https://tanstack.com/query/latest/docs/framework/react/installation) | Install and set up |
| [Quick Start](https://tanstack.com/query/latest/docs/framework/react/quick-start) | Minimal working example |
| [Devtools](https://tanstack.com/query/latest/docs/framework/react/devtools) | Inspect the cache while developing |
| [Comparison](https://tanstack.com/query/latest/docs/framework/react/comparison) | How Query compares to alternatives |
| [TypeScript](https://tanstack.com/query/latest/docs/framework/react/typescript) | Typing queries and mutations |
| [GraphQL](https://tanstack.com/query/latest/docs/framework/react/graphql) | Using Query with GraphQL |
| [React Native](https://tanstack.com/query/latest/docs/framework/react/react-native) | Using Query in React Native |

---

## 7. Suggested Learning Path

1. Read the Overview (motivation and example).
2. Follow Installation and Quick Start.
3. Add the Devtools to see the cache working.
4. Work through the Guides, starting with Important Defaults.
5. Use the API Reference as you build.

Other resources named on the page:
- The official TanStack Query Course: https://query.gg
- Article "Why You Want React Query": https://tkdodo.eu/blog/why-you-want-react-query
- Runnable example: https://stackblitz.com/github/TanStack/query/tree/main/examples/react/simple

---

## 8. Install

```bash
npm install @tanstack/react-query
```
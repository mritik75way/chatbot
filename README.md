## Chatbot App — README

A modular React chatbot application that integrates an AI API, built with a modern frontend stack and strict TypeScript configuration.

---

### Tech Stack

* React + Vite
* TypeScript (strict mode)
* React Router
* Redux Toolkit + RTK Query
* Tailwind CSS
* Ant Design
* Markdown rendering for AI responses

---

### Features

* Chat interface with user and AI message bubbles
* AI-powered responses via API integration
* Redux state management
* RTK Query API handling
* Markdown rendering for formatted responses
* Auto-scroll chat behavior
* Error boundary protection
* Modular folder architecture

---

### Project Structure

```
src/
  app/
    store.ts

  router/
    index.tsx

  layouts/
    AppLayout.tsx

  shared/
    types/
      chat.ts
    ErrorBoundary.tsx

  features/
    chat/
      api/
        geminiApi.ts
      pages/
        ChatPage.tsx
      chatSlice.ts
```

---

### Setup

1. Clone the repository:

```
git clone <repo-url>
```

2. Install dependencies:

```
npm install
```

3. Create environment file:

```
.env
```

Add your API key:

```
VITE_GEMINI_KEY=your_api_key_here
```

4. Start development server:

```
npm run dev
```

---

### Environment Variables

* `VITE_GEMINI_KEY` — API key used for AI requests

---

### Architecture Notes

* Feature-based modular structure
* Redux Toolkit manages chat state
* RTK Query handles API caching and async flow
* Markdown renderer formats AI responses
* Error boundary prevents UI crashes

---

### Future Improvements

* Message persistence
* Streaming AI responses
* Syntax-highlighted code blocks
* Dark mode support
* Chat history management
* Advanced UI polish
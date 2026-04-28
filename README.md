# JS Interview Prep — Interactive Learning Platform

An interactive Next.js application for mastering JavaScript interview concepts with detailed explanations, real-world examples, and practice questions.

## Features

✅ **10 Core JavaScript Topics** with detailed coverage:
- Closure
- Hoisting  
- Event Loop
- Promises
- Async/Await
- this Keyword
- call/apply/bind
- Prototype Chain
- Execution Context
- Call Stack

✅ **Three-Layer Learning Approach**:
1. **Definition** - Technical explanation
2. **Layman's Example** - Easy-to-understand analogy
3. **Real-World Use Cases** - Practical applications

✅ **25+ Interview Questions** with detailed answers

✅ **Progress Tracking** - Automatically saves viewed topics to localStorage

✅ **Interactive UI**:
- Search and filter topics by category
- Click topics to view detailed explanations
- Expandable Q&A sections
- Terminal-inspired dark theme with grid background

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Project Structure

```
js-interview-prep/
├── app/
│   ├── globals.css       # Global styles with custom CSS variables
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main page with topic grid
├── components/
│   ├── TopicCard.tsx     # Topic card component
│   └── TopicDetail.tsx   # Detailed topic view with Q&A
├── data/
│   ├── topics.ts         # Topic definitions and explanations
│   └── questions.ts      # Interview questions database
└── package.json
```

## Adding New Topics

Edit `data/topics.ts`:

```typescript
{
  id: 'your_topic',
  name: 'Your Topic Name',
  cat: 'core', // or 'async', 'dom', 'advanced', 'es6'
  definition: 'Technical explanation...',
  laymanExample: 'Easy analogy...',
  realWorldUse: 'Practical applications...'
}
```

## Adding Questions

Edit `data/questions.ts`:

```typescript
your_topic: [
  { 
    q: 'Your question?', 
    diff: 'easy', // or 'med', 'hard'
    a: 'Detailed answer...' 
  }
]
```

## Tech Stack

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Custom CSS Variables** - Terminal-inspired theme

## Design Philosophy

- **Minimal & Fast** - No heavy dependencies
- **Developer-Focused** - Terminal aesthetic, monospace fonts
- **Progressive Learning** - From simple analogies to technical depth
- **Interview-Ready** - Real questions with comprehensive answers

## Future Enhancements

- [ ] Add more topics (40+ total planned)
- [ ] Code playground for testing concepts
- [ ] Spaced repetition quiz mode
- [ ] Export progress as PDF
- [ ] Dark/light theme toggle
- [ ] Search within topic content

## License

MIT

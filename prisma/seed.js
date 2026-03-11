import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

await prisma.post.createMany({
  data: [
    {
      title: "Getting Started with React 19",
      excerpt: "Explore the new features in React 19 including improved performance and developer experience.",
      content: "React 19 brings several exciting improvements to the table. The concurrent rendering feature allows for smoother user interfaces by interruptible rendering. New hooks like useTransition and useDeferredValue help manage loading states more effectively. The automatic batching of state updates reduces unnecessary re-renders, making applications faster and more efficient.",
      author: "Alex Chen",
      category: "Frontend"
    },
    {
      title: "Building APIs with Express.js",
      excerpt: "Learn how to create robust RESTful APIs using Express.js and best practices for production.",
      content: "Express.js is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications. When building APIs, it's important to implement proper error handling, input validation, authentication middleware, and comprehensive logging. This guide covers all these aspects with practical examples.",
      author: "Sarah Johnson",
      category: "Backend"
    },
    {
      title: "Modern CSS Techniques",
      excerpt: "Discover the latest CSS features that make styling easier and more powerful.",
      content: "CSS has evolved significantly in recent years. CSS Grid and Flexbox have revolutionized layouts, while custom properties (CSS variables) make theming a breeze. Container queries enable responsive components that adapt to their parent, not just the viewport. New color functions and gap properties provide more design flexibility than ever before.",
      author: "Mike Thompson",
      category: "Design"
    },
    {
      title: "TypeScript Best Practices",
      excerpt: "Write better TypeScript code with these essential tips and patterns.",
      content: "TypeScript adds static typing to JavaScript, catching errors at compile time rather than runtime. Key best practices include strictly typing function parameters and return values, using interfaces for object shapes, leveraging utility types, and avoiding 'any' when possible. The compiler is your friend—listen to its warnings.",
      author: "Emily Davis",
      category: "Frontend"
    },
    {
      title: "PostgreSQL Performance Tips",
      excerpt: "Optimize your database queries and improve application performance.",
      content: "PostgreSQL is a powerful relational database with many optimization features. Proper indexing is crucial—create indexes on columns used in WHERE, JOIN, and ORDER BY clauses. Use EXPLAIN ANALYZE to understand query execution plans. Consider partitioning large tables, using connection pooling, and implementing caching for frequently accessed data.",
      author: "James Wilson",
      category: "Backend"
    }
  ],
  skipDuplicates: true
});

await prisma.$disconnect();
console.log('Database seeded successfully!');
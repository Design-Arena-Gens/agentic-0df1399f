export const metadata = {
  title: 'Testing Strategies Demo',
  description: 'Comprehensive testing strategies with Jest, React Testing Library, and Playwright',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <style>{`
          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }

          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.6;
          }

          h1 {
            margin-bottom: 1rem;
            color: #333;
          }

          h2 {
            margin-bottom: 1rem;
            color: #555;
          }

          h3 {
            margin-bottom: 0.5rem;
            color: #666;
          }

          button {
            padding: 0.5rem 1rem;
            margin: 0.25rem;
            background: #0070f3;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 14px;
          }

          button:hover {
            background: #0051cc;
          }

          input[type="text"] {
            padding: 0.5rem;
            border: 1px solid #ddd;
            border-radius: 4px;
            font-size: 14px;
          }

          .counter, .todo-list {
            padding: 1.5rem;
            border: 1px solid #ddd;
            border-radius: 8px;
            background: white;
          }

          .button-group {
            margin-top: 1rem;
          }

          .input-section {
            display: flex;
            gap: 0.5rem;
            margin-bottom: 1rem;
          }

          .input-section input {
            flex: 1;
          }

          .todo-list ul {
            list-style: none;
            margin-top: 1rem;
          }

          .todo-list li {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.5rem;
            margin: 0.25rem 0;
            background: #f9f9f9;
            border-radius: 4px;
          }

          .todo-list li.completed span {
            text-decoration: line-through;
            color: #888;
          }

          .todo-list li span {
            flex: 1;
          }

          code {
            background: #e0e0e0;
            padding: 0.2rem 0.4rem;
            border-radius: 3px;
            font-family: 'Courier New', monospace;
          }
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}

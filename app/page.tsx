import Counter from '@/components/Counter';
import TodoList from '@/components/TodoList';

export default function Home() {
  return (
    <main style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Testing Strategies Demo</h1>
      <p>
        This application demonstrates comprehensive testing strategies including:
        unit tests, integration tests, and E2E tests.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
        <section>
          <Counter />
        </section>

        <section>
          <TodoList />
        </section>
      </div>

      <section style={{ marginTop: '2rem', padding: '1rem', background: '#f5f5f5', borderRadius: '8px' }}>
        <h3>Test Coverage</h3>
        <ul>
          <li><strong>Unit Tests:</strong> Testing individual functions and utilities (Calculator, API helpers)</li>
          <li><strong>Component Tests:</strong> Testing React components in isolation (Counter, TodoList)</li>
          <li><strong>Integration Tests:</strong> Testing component interactions</li>
          <li><strong>E2E Tests:</strong> Testing complete user flows with Playwright</li>
        </ul>
        <p>Run <code>npm test:ci</code> for full test suite with coverage</p>
        <p>Run <code>npm run test:e2e</code> for end-to-end tests</p>
      </section>
    </main>
  );
}

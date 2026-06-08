import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Database, KeyRound, ShieldCheck, Code2 } from 'lucide-react';
import './styles.css';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

const modules = [
  {
    id: 'sql',
    title: 'SQL Injection',
    icon: Database,
    scenario: 'Search demo users and compare interpolated SQL with a parameterized query.',
    defaultInput: "' or '1'='1",
  },
  {
    id: 'xss',
    title: 'XSS',
    icon: Code2,
    scenario: 'Submit comment HTML and compare raw rendering with escaped output.',
    defaultInput: '<img src=x onerror=alert(1)>',
  },
  {
    id: 'auth',
    title: 'JWT/Auth',
    icon: KeyRound,
    scenario: 'Claim an admin role as a normal user and compare trusted claims with server-side authorization.',
    defaultInput: 'alice',
  },
];

function App() {
  const [active, setActive] = useState(modules[0]);
  const [input, setInput] = useState(modules[0].defaultInput);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  function selectModule(module) {
    setActive(module);
    setInput(module.defaultInput);
    setResult(null);
  }

  async function run(mode) {
    setLoading(true);
    setResult(null);
    try {
      const response = await callLab(active.id, mode, input);
      const body = await response.json();
      setResult({ mode, status: response.status, body });
    } catch (error) {
      setResult({ mode, status: 'network', body: { message: error.message } });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <aside>
        <div className="brand">
          <ShieldCheck size={28} />
          <h1>VulnLab</h1>
        </div>
        <nav>
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <button
                key={module.id}
                className={active.id === module.id ? 'active' : ''}
                onClick={() => selectModule(module)}
                title={module.title}
              >
                <Icon size={18} />
                <span>{module.title}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      <section className="workspace">
        <header>
          <p>Local education lab</p>
          <h2>{active.title}</h2>
        </header>

        <div className="lab-panel">
          <div className="scenario">
            <h3>Scenario</h3>
            <p>{active.scenario}</p>
          </div>

          <label>
            Input
            <textarea value={input} onChange={(event) => setInput(event.target.value)} rows={4} />
          </label>

          <div className="actions">
            <button onClick={() => run('vulnerable')} disabled={loading}>Run vulnerable</button>
            <button onClick={() => run('secure')} disabled={loading}>Run secure</button>
          </div>
        </div>

        <section className="result">
          <div>
            <h3>Response</h3>
            <span>{result ? `${result.mode} / ${result.status}` : 'Waiting'}</span>
          </div>
          <pre>{JSON.stringify(result?.body ?? { message: 'Run a lab path to compare behavior.' }, null, 2)}</pre>
        </section>
      </section>
    </main>
  );
}

async function callLab(moduleId, mode, input) {
  if (moduleId === 'sql') {
    return fetch(`${API_URL}/api/labs/sql/${mode}?query=${encodeURIComponent(input)}`);
  }

  if (moduleId === 'xss') {
    return fetch(`${API_URL}/api/labs/xss/${mode}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: input }),
    });
  }

  return fetch(`${API_URL}/api/labs/auth/${mode}/admin-report`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: input, role: 'ADMIN' }),
  });
}

createRoot(document.getElementById('root')).render(<App />);

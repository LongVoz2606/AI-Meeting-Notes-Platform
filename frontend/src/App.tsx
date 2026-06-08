import { useMemo, useState } from 'react';

type PortalArea = 'auth' | 'workspace' | 'meeting' | 'tasks' | 'dashboard';

const portalAreas: Array<{
  key: PortalArea;
  title: string;
  description: string;
  services: string[];
}> = [
  {
    key: 'auth',
    title: 'Auth Area',
    description: 'Google / GitHub login, session state, and redirect handling.',
    services: ['identity-service'],
  },
  {
    key: 'workspace',
    title: 'Workspace Area',
    description: 'Create workspace, manage members, and handle permissions.',
    services: ['workspace-service'],
  },
  {
    key: 'meeting',
    title: 'Meeting Area',
    description: 'Upload audio/video, view transcript, summary, and action items.',
    services: ['media-service', 'meeting-intelligence-service'],
  },
  {
    key: 'tasks',
    title: 'Task Area',
    description: 'Convert action items into tasks and track assignment status.',
    services: ['task-service'],
  },
  {
    key: 'dashboard',
    title: 'Dashboard Area',
    description: 'Show meeting metrics, task stats, and usage trends.',
    services: ['analytics-service'],
  },
];

const shellStyles = {
  page: {
    minHeight: '100vh',
    background:
      'radial-gradient(circle at top left, rgba(63, 94, 251, 0.18), transparent 30%), linear-gradient(180deg, #0b1020 0%, #111827 100%)',
    color: '#e5e7eb',
    fontFamily: 'Inter, system-ui, sans-serif',
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '40px 24px 56px',
  },
  header: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 12,
    marginBottom: 28,
  },
  badge: {
    alignSelf: 'flex-start',
    padding: '6px 12px',
    borderRadius: 999,
    background: 'rgba(59, 130, 246, 0.18)',
    color: '#93c5fd',
    border: '1px solid rgba(147, 197, 253, 0.25)',
    fontSize: 12,
    letterSpacing: 0.3,
  },
  layout: {
    display: 'grid',
    gridTemplateColumns: '280px 1fr',
    gap: 20,
  },
  panel: {
    background: 'rgba(15, 23, 42, 0.78)',
    border: '1px solid rgba(148, 163, 184, 0.18)',
    borderRadius: 20,
    boxShadow: '0 24px 80px rgba(0, 0, 0, 0.35)',
  },
  sidebar: {
    padding: 16,
  },
  content: {
    padding: 24,
  },
  button: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 4,
    padding: '14px 16px',
    borderRadius: 14,
    border: '1px solid transparent',
    background: 'transparent',
    color: '#e5e7eb',
    textAlign: 'left' as const,
    cursor: 'pointer',
  },
  buttonActive: {
    background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.22), rgba(99, 102, 241, 0.18))',
    borderColor: 'rgba(96, 165, 250, 0.35)',
  },
  card: {
    background: 'rgba(30, 41, 59, 0.68)',
    border: '1px solid rgba(148, 163, 184, 0.16)',
    borderRadius: 16,
    padding: 16,
  },
};

export default function App() {
  const [activeArea, setActiveArea] = useState<PortalArea>('meeting');

  const selectedArea = useMemo(
    () => portalAreas.find((area) => area.key === activeArea) ?? portalAreas[2],
    [activeArea],
  );

  return (
    <main style={shellStyles.page}>
      <div style={shellStyles.container}>
        <section style={shellStyles.header}>
          <span style={shellStyles.badge}>Single Portal Shell</span>
          <h1 style={{ margin: 0, fontSize: 40, lineHeight: 1.1 }}>AI Meeting Notes Platform</h1>
          <p style={{ margin: 0, maxWidth: 760, color: '#cbd5e1', fontSize: 16, lineHeight: 1.7 }}>
            One frontend portal handles auth, workspace, meeting, task, and dashboard flows, while calling the
            backend services that own each capability.
          </p>
        </section>

        <section style={shellStyles.layout}>
          <aside style={{ ...shellStyles.panel, ...shellStyles.sidebar }}>
            <h2 style={{ marginTop: 0, fontSize: 16 }}>Portal Areas</h2>
            <div style={{ display: 'grid', gap: 10 }}>
              {portalAreas.map((area) => {
                const isActive = area.key === activeArea;

                return (
                  <button
                    key={area.key}
                    type="button"
                    onClick={() => setActiveArea(area.key)}
                    style={{
                      ...shellStyles.button,
                      ...(isActive ? shellStyles.buttonActive : {}),
                    }}
                  >
                    <strong style={{ fontSize: 14 }}>{area.title}</strong>
                    <span style={{ color: '#94a3b8', fontSize: 13 }}>{area.description}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          <section style={{ ...shellStyles.panel, ...shellStyles.content }}>
            <h2 style={{ marginTop: 0, fontSize: 22 }}>{selectedArea.title}</h2>
            <p style={{ color: '#cbd5e1', lineHeight: 1.7 }}>{selectedArea.description}</p>

            <div style={{ display: 'grid', gap: 14, marginTop: 24 }}>
              <div style={shellStyles.card}>
                <h3 style={{ marginTop: 0, marginBottom: 8, fontSize: 15 }}>Backend services used</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {selectedArea.services.map((service) => (
                    <span
                      key={service}
                      style={{
                        padding: '6px 10px',
                        borderRadius: 999,
                        background: 'rgba(37, 99, 235, 0.16)',
                        color: '#bfdbfe',
                        fontSize: 12,
                      }}
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <div style={shellStyles.card}>
                <h3 style={{ marginTop: 0, marginBottom: 8, fontSize: 15 }}>Portal responsibilities</h3>
                <ul style={{ margin: 0, paddingLeft: 20, color: '#cbd5e1', lineHeight: 1.8 }}>
                  <li>Route user to the correct working area.</li>
                  <li>Fetch data from the corresponding backend services.</li>
                  <li>Keep shared UI and state inside one frontend shell.</li>
                </ul>
              </div>
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}

import { useMemo, useState } from 'react';

type Project = {
  id: number;
  title: string;
  format: string;
  updated: string;
  step: string;
  progress: number;
};

type View = 'Overview' | 'Projects' | 'Research' | 'Script Studio' | 'Voice Studio' | 'Visual Studio' | 'Video Editor' | 'Publishing' | 'Settings';

const navGroups: { label: string; items: { name: View; icon: string }[] }[] = [
  { label: 'WORKSPACE', items: [
    { name: 'Overview', icon: '◫' }, { name: 'Projects', icon: '▤' },
  ] },
  { label: 'CREATE', items: [
    { name: 'Research', icon: '⌕' }, { name: 'Script Studio', icon: '✎' },
    { name: 'Voice Studio', icon: '♫' }, { name: 'Visual Studio', icon: '▧' },
    { name: 'Video Editor', icon: '▣' },
  ] },
  { label: 'GROW', items: [
    { name: 'Publishing', icon: '↗' }, { name: 'Settings', icon: '⚙' },
  ] },
];

const initialProjects: Project[] = [
  { id: 1, title: 'The hidden cost of a six-figure salary', format: 'Long-form video', updated: 'Today', step: 'Script review', progress: 42 },
  { id: 2, title: 'How compound interest quietly builds wealth', format: 'Explainer', updated: 'Yesterday', step: 'Topic research', progress: 18 },
  { id: 3, title: 'Why the best stories start with a question', format: 'Story-led video', updated: 'Dec 18', step: 'Visual planning', progress: 76 },
];

const workflow = [
  { number: '01', title: 'Research', detail: 'Find a strong topic and understand the audience.', status: 'Topic discovery' },
  { number: '02', title: 'Write', detail: 'Shape research into a compelling, structured script.', status: 'Script drafting' },
  { number: '03', title: 'Voice', detail: 'Create narration and review the delivery.', status: 'Voice generation' },
  { number: '04', title: 'Visuals', detail: 'Plan scenes and generate supporting assets.', status: 'Scene creation' },
  { number: '05', title: 'Edit', detail: 'Assemble narration, scenes, music and captions.', status: 'Video assembly' },
  { number: '06', title: 'Publish', detail: 'Prepare metadata and approve the final upload.', status: 'Publishing' },
];

function App() {
  const [view, setView] = useState<View>('Overview');
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const stored = localStorage.getItem('ultimate-projects');
      return stored ? JSON.parse(stored) as Project[] : initialProjects;
    } catch { return initialProjects; }
  });
  const [showModal, setShowModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newFormat, setNewFormat] = useState('Long-form video');
  const [toast, setToast] = useState('');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const completed = useMemo(() => projects.filter((p) => p.progress === 100).length, [projects]);

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(''), 2600);
  }

  function saveProjects(next: Project[]) {
    setProjects(next);
    localStorage.setItem('ultimate-projects', JSON.stringify(next));
  }

  function createProject(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = newTitle.trim();
    if (!title) return;
    const project: Project = {
      id: Date.now(), title, format: newFormat, updated: 'Just now', step: 'Ready to research', progress: 0,
    };
    saveProjects([project, ...projects]);
    setNewTitle('');
    setShowModal(false);
    setView('Projects');
    setActiveProject(project);
    notify('Your new video workspace is ready.');
  }

  function updateProgress(project: Project, progress: number) {
    const updated = projects.map((p) => p.id === project.id ? { ...p, progress, step: progress === 100 ? 'Ready to publish' : 'In progress', updated: 'Just now' } : p);
    saveProjects(updated);
    setActiveProject(updated.find((p) => p.id === project.id) ?? null);
    notify(progress === 100 ? 'Project marked as complete.' : 'Project progress saved.');
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-row">
          <div className="brand-mark">U</div>
          <div><div className="brand-name">ULTIMATE<span>.</span></div><div className="brand-caption">CREATOR WORKSPACE</div></div>
        </div>
        <button className="workspace-switch"><span className="workspace-avatar">K</span><span className="workspace-text"><strong>My workspace</strong><small>Personal plan</small></span><span className="chevron">⌄</span></button>
        <nav className="side-nav" aria-label="Main navigation">
          {navGroups.map((group) => <div className="nav-group" key={group.label}>
            <div className="nav-label">{group.label}</div>
            {group.items.map((item) => <button key={item.name} className={`nav-item ${view === item.name ? 'active' : ''}`} onClick={() => { setView(item.name); setActiveProject(null); }}>
              <span className="nav-icon">{item.icon}</span><span>{item.name}</span>{item.name === 'Projects' && <span className="nav-count">{projects.length}</span>}
            </button>)}
          </div>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon">✦</div><strong>Build something great.</strong><p>Your entire video workflow, in one place.</p><button onClick={() => notify('Help centre will be connected in a later build.')}>Explore the workspace <span>→</span></button></div>
          <div className="profile-row"><div className="profile-avatar">MK</div><div className="profile-copy"><strong>My account</strong><small>Starter workspace</small></div><button className="more-button" aria-label="More account options" onClick={() => setView('Settings')}>···</button></div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar"><div className="breadcrumb"><span>Workspace</span><b>/</b><strong>{view}</strong></div><div className="top-actions"><span className="status-pill"><i></i> All systems operational</span><button className="icon-button" aria-label="Notifications" onClick={() => notify('You are all caught up.')}>♧</button><div className="top-avatar">MK</div></div></header>
        <div className="page-content">
          {view === 'Overview' && <>
            <div className="welcome-row"><div><div className="eyebrow">YOUR CREATION HQ</div><h1>Make your next video <span>happen.</span></h1><p className="page-subtitle">From the first idea to the final upload, build your video in one connected workspace.</p></div><button className="primary-button" onClick={() => setShowModal(true)}><span>＋</span> New video project</button></div>
            <section className="hero-panel"><div className="hero-glow"></div><div className="hero-content"><div className="hero-tag"><span className="sparkle">✦</span> THE CREATOR ENGINE</div><h2>One idea.<br/><em>Every step.</em> One workspace.</h2><p>Research, script, narrate, create visuals, edit and publish — with you in control at every approval point.</p><button className="hero-button" onClick={() => setShowModal(true)}>Start creating <span>→</span></button></div><div className="hero-graphic"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="orbit-core"><span>U</span><small>AI ENGINE</small></div><div className="orbit-node node-a">⌕<small>RESEARCH</small></div><div className="orbit-node node-b">✎<small>SCRIPT</small></div><div className="orbit-node node-c">♫<small>VOICE</small></div><div className="orbit-node node-d">▧<small>VISUALS</small></div><div className="orbit-node node-e">▣<small>EDIT</small></div><div className="orbit-node node-f">↗<small>PUBLISH</small></div></div></section>
            <div className="section-heading"><div><h2>Your workspace</h2><p>A quick look at what you are building.</p></div><button className="text-button" onClick={() => setView('Projects')}>View all projects <span>→</span></button></div>
            <div className="stats-grid"><div className="stat-card"><div className="stat-top"><span>ACTIVE PROJECTS</span><span className="stat-icon purple">▤</span></div><strong>{projects.filter(p => p.progress < 100).length.toString().padStart(2, '0')}</strong><small>Currently in production</small></div><div className="stat-card"><div className="stat-top"><span>COMPLETED VIDEOS</span><span className="stat-icon green">✓</span></div><strong>{completed.toString().padStart(2, '0')}</strong><small>Ready for your channel</small></div><div className="stat-card"><div className="stat-top"><span>WORKFLOW STAGES</span><span className="stat-icon blue">⌘</span></div><strong>06</strong><small>From idea to publishing</small></div><div className="stat-card"><div className="stat-top"><span>YOUR APPROVAL</span><span className="stat-icon amber">◉</span></div><strong>100<span className="percent">%</span></strong><small>You stay in control</small></div></div>
            <div className="lower-grid"><section className="projects-panel"><div className="panel-heading"><div><h3>Recent projects</h3><p>Pick up where you left off.</p></div><button className="subtle-button" onClick={() => setShowModal(true)}>＋ New project</button></div><ProjectList projects={projects.slice(0, 3)} onOpen={(p) => { setActiveProject(p); setView('Projects'); }} /></section><section className="workflow-panel"><div className="panel-heading"><div><h3>Your production flow</h3><p>One connected process.</p></div><span className="flow-badge">6 STAGES</span></div><div className="workflow-list">{workflow.map((step, index) => <div className="workflow-step" key={step.number}><div className="step-number">{step.number}</div><div className="step-copy"><strong>{step.title}</strong><small>{step.detail}</small></div>{index < workflow.length - 1 && <span className="step-arrow">→</span>}</div>)}</div></section></div>
          </>}
          {view === 'Projects' && <><PageHeader eyebrow="YOUR WORK IN PROGRESS" title="Video projects" description="Every video starts here. Open a project to continue its production journey." action={<button className="primary-button" onClick={() => setShowModal(true)}>＋ New video project</button>} />{activeProject ? <ProjectDetail project={activeProject} onBack={() => setActiveProject(null)} onProgress={updateProgress} /> : <section className="projects-page-panel"><ProjectList projects={projects} onOpen={setActiveProject} emptyLabel="No projects yet. Create your first video project to get started." /></section>}</>}
          {view !== 'Overview' && view !== 'Projects' && <ModulePage view={view} onCreate={() => setShowModal(true)} onNotify={notify} />}
        </div>
      </main>

      {showModal && <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setShowModal(false); }}><form className="project-modal" onSubmit={createProject}><div className="modal-top"><div className="modal-symbol">✦</div><button type="button" className="close-button" onClick={() => setShowModal(false)}>×</button></div><div className="eyebrow">LET'S MAKE SOMETHING</div><h2>Start a new video</h2><p>Give your project a working title. You can change it at any time.</p><label htmlFor="project-name">Video title</label><input id="project-name" autoFocus value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="e.g. The story behind Apple" maxLength={100} required /><label htmlFor="project-format">Video format</label><select id="project-format" value={newFormat} onChange={(e) => setNewFormat(e.target.value)}><option>Long-form video</option><option>YouTube Shorts</option><option>Explainer</option><option>Story-led video</option><option>Documentary</option></select><button className="primary-button modal-submit" type="submit">Create video workspace <span>→</span></button><small className="modal-note">Nothing is published without your approval.</small></form></div>}
      {toast && <div className="toast"><span>✓</span>{toast}</div>}
    </div>
  );
}

function PageHeader({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: React.ReactNode }) {
  return <div className="module-header"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p className="page-subtitle">{description}</p></div>{action}</div>;
}

function ProjectList({ projects, onOpen, emptyLabel }: { projects: Project[]; onOpen: (project: Project) => void; emptyLabel?: string }) {
  if (!projects.length) return <div className="empty-state"><div>▤</div><strong>No video projects yet</strong><p>{emptyLabel ?? 'Create a project and it will appear here.'}</p></div>;
  return <div className="project-list">{projects.map((project) => <button className="project-row" key={project.id} onClick={() => onOpen(project)}><div className="project-thumb">{project.format.includes('Shorts') ? '▣' : '▶'}</div><div className="project-info"><strong>{project.title}</strong><small>{project.format} <span>·</span> {project.updated}</small><div className="progress-track"><i style={{ width: `${project.progress}%` }} /></div></div><div className="project-status"><span>{project.step}</span><strong>{project.progress}%</strong></div><span className="row-chevron">→</span></button>)}</div>;
}

function ProjectDetail({ project, onBack, onProgress }: { project: Project; onBack: () => void; onProgress: (p: Project, n: number) => void }) {
  return <section className="detail-panel"><button className="back-button" onClick={onBack}>← All projects</button><div className="detail-title-row"><div><div className="eyebrow">VIDEO WORKSPACE</div><h2>{project.title}</h2><p>{project.format} · Updated {project.updated}</p></div><span className="detail-progress">{project.progress}% complete</span></div><div className="detail-progress-track"><i style={{ width: `${project.progress}%` }} /></div><div className="detail-workflow">{workflow.map((step, index) => <div className={`detail-step ${project.progress >= (index + 1) * 16 ? 'step-done' : ''}`} key={step.number}><div className="detail-step-icon">{project.progress >= (index + 1) * 16 ? '✓' : step.number}</div><div><strong>{step.title}</strong><small>{step.detail}</small></div><span>{project.progress >= (index + 1) * 16 ? 'In progress / done' : 'Not started'}</span></div>)}</div><div className="demo-control"><div><strong>Development preview</strong><p>Move the progress slider to test how project tracking works. AI services will be connected in later stages.</p></div><input aria-label="Project progress" type="range" min="0" max="100" step="1" value={project.progress} onChange={(e) => onProgress(project, Number(e.target.value))} /></div></section>;
}

function ModulePage({ view, onCreate, onNotify }: { view: View; onCreate: () => void; onNotify: (message: string) => void }) {
  const content: Record<Exclude<View, 'Overview' | 'Projects'>, { eyebrow: string; description: string; symbol: string; title: string; bullets: string[]; action: string }> = {
    'Research': { eyebrow: 'STAGE 01 · DISCOVER', description: 'Turn a rough idea into a researched video direction with a clear audience and angle.', symbol: '⌕', title: 'Find the next video worth making.', bullets: ['Topic and niche exploration', 'Audience questions and search intent', 'Competitor and trend analysis', 'Research notes with source tracking'], action: 'Start a research project' },
    'Script Studio': { eyebrow: 'STAGE 02 · WRITE', description: 'Create structured, retention-focused scripts that sound human and fit your channel.', symbol: '✎', title: 'Give your idea a story.', bullets: ['Video outline and chapter structure', 'Hooks, narration and transitions', 'Tone and length controls', 'Human review before voice generation'], action: 'Create a script' },
    'Voice Studio': { eyebrow: 'STAGE 03 · NARRATE', description: 'Turn approved scripts into narration, then review and refine the delivery.', symbol: '♫', title: 'Find the voice of your video.', bullets: ['Voice provider integration', 'Pacing and pronunciation controls', 'Segment-by-segment regeneration', 'Listen and approve before editing'], action: 'Prepare narration' },
    'Visual Studio': { eyebrow: 'STAGE 04 · DESIGN', description: 'Translate each script beat into a visual plan and supporting creative assets.', symbol: '▧', title: 'Make every scene count.', bullets: ['Scene-by-scene visual breakdown', 'Image and video generation providers', 'Prompt and asset library', 'Review and approve every scene'], action: 'Plan video visuals' },
    'Video Editor': { eyebrow: 'STAGE 05 · ASSEMBLE', description: 'Bring narration, visuals, captions and music together into a reviewable video.', symbol: '▣', title: 'Bring the story together.', bullets: ['Timeline and scene sequencing', 'Narration and music alignment', 'Captions and transitions', 'Render preview before final export'], action: 'Open an editing workspace' },
    'Publishing': { eyebrow: 'STAGE 06 · DISTRIBUTE', description: 'Prepare the metadata and final upload while keeping the creator in control.', symbol: '↗', title: 'Publish on your terms.', bullets: ['Title, description and tag assistance', 'Thumbnail and metadata checklist', 'YouTube account connection', 'Final approval before anything goes live'], action: 'Prepare a video for publishing' },
    'Settings': { eyebrow: 'WORKSPACE PREFERENCES', description: 'Manage workspace preferences and future service connections.', symbol: '⚙', title: 'Your workspace, your rules.', bullets: ['Account and workspace profile', 'AI provider connections', 'YouTube channel connection', 'Billing, privacy and security controls'], action: 'Review setup checklist' },
  };
  const item = content[view as Exclude<View, 'Overview' | 'Projects'>];
  return <><PageHeader eyebrow={item.eyebrow} title={view} description={item.description} /><section className="module-hero"><div className="module-symbol">{item.symbol}</div><div className="module-copy"><div className="eyebrow">ULTIMATE WORKFLOW</div><h2>{item.title}</h2><p>This module is part of the product foundation. The interface and workflow are mapped out; provider APIs and server-side processing will be implemented in the next development stages.</p><button className="primary-button" onClick={() => view === 'Settings' ? onNotify('Provider connections will be added after the secure backend is ready.') : onCreate()}>{item.action} <span>→</span></button></div></section><div className="section-heading module-section-heading"><div><h2>Planned capabilities</h2><p>What this part of ULTIMATE will handle.</p></div><span className="coming-pill">IN DEVELOPMENT</span></div><div className="capability-grid">{item.bullets.map((bullet, i) => <div className="capability-card" key={bullet}><span className="capability-number">0{i + 1}</span><strong>{bullet}</strong><span className="capability-arrow">↗</span></div>)}</div></>;
}

export default App;

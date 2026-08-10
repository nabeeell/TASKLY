import { useState, useEffect } from 'react';

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('taskly_tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [theme, setTheme] = useState(() => localStorage.getItem('taskly_theme') || 'light');
  const [text, setText] = useState('');
  const [category, setCategory] = useState('Personal');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => { localStorage.setItem('taskly_tasks', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') { root.classList.add('dark'); root.style.backgroundColor = '#0f172a'; }
    else { root.classList.remove('dark'); root.style.backgroundColor = '#f8fafc'; }
    localStorage.setItem('taskly_theme', theme);
  }, [theme]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const newTask = { id: Date.now(), text, category, priority, dueDate, completed: false };
    setTasks([newTask, ...tasks]);
    setText('');
  };

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const rate = total ? Math.round((completed / total) * 100) : 0;

  const processed = tasks
    .filter(t => {
      const sMatch = t.text.toLowerCase().includes(search.toLowerCase());
      const cMatch = filterCategory === 'All' || t.category === filterCategory;
      const tMatch = filterStatus === 'All' || (filterStatus === 'Completed' ? t.completed : !t.completed);
      return sMatch && cMatch && tMatch;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') return b.id - a.id;
      if (sortBy === 'dueDate') return (!a.dueDate) ? 1 : (!b.dueDate) ? -1 : new Date(a.dueDate) - new Date(b.dueDate);
      if (sortBy === 'priority') {
        const w = { High: 3, Medium: 2, Low: 1 };
        return w[b.priority] - w[a.priority];
      }
      return 0;
    });

  return (
    <div className="min-h-screen p-4 sm:p-8 transition-colors duration-300 bg-slate-50 text-slate-800 dark:bg-slate-900 dark:text-slate-100">
      <div className="max-w-2xl mx-auto">
        <header className="flex justify-between items-center mb-8 p-6 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg">
          <div>
            <h1 className="text-3xl font-black tracking-tight">TASKLY</h1>
            <p className="text-xs mt-1 opacity-80">Stay Organized,Stay Creative</p>
          </div>
          <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className="px-4 py-2 text-xs font-bold rounded-xl border border-white/20 bg-white/10 hover:bg-white/20">
            {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </button>
        </header>

        <div className="grid grid-cols-3 gap-3 mb-6 text-center text-xs font-bold uppercase tracking-wide">
          <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 dark:bg-slate-800 dark:border-slate-700/60">
            <span className="block text-2xl font-black">{total}</span> Total
          </div>
          <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 dark:bg-slate-800 dark:border-slate-700/60 text-emerald-500">
            <span className="block text-2xl font-black">{completed}</span> Done
          </div>
          <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 dark:bg-slate-800 dark:border-slate-700/60 text-blue-500">
            <span className="block text-2xl font-black">{rate}%</span> Progress
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-5 bg-white border border-slate-100 dark:bg-slate-800 dark:border-slate-700/60 rounded-2xl shadow-md space-y-4 mb-6">
          <input type="text" value={text} onChange={e => setText(e.target.value)} placeholder="What needs attention today?..." className="w-full p-3 bg-slate-50 border border-slate-200 dark:bg-slate-900 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white placeholder-slate-400" required />
          <div className="grid grid-cols-3 gap-2 text-xs">
            <select value={category} onChange={e => setCategory(e.target.value)} className="p-3 bg-slate-50 border border-slate-200 dark:bg-slate-900 dark:border-slate-700 rounded-xl text-slate-800 dark:text-white font-medium">
              <option value="Work">Work</option>
              <option value="Personal">Personal</option>
              <option value="Urgent">Urgent</option>
              <option value="Study">Study</option>
            </select>
            <select value={priority} onChange={e => setPriority(e.target.value)} className="p-3 bg-slate-50 border border-slate-200 dark:bg-slate-900 dark:border-slate-700 rounded-xl text-slate-800 dark:text-white font-medium">
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
            <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="p-3 bg-slate-50 border border-slate-200 dark:bg-slate-900 dark:border-slate-700 rounded-xl text-slate-800 dark:text-white" />
          </div>
          <button type="submit" className="w-full p-3 bg-blue-600 text-white font-bold text-sm rounded-xl shadow-md hover:bg-blue-700 transition-colors">Create Task</button>
        </form>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6 text-xs font-semibold">
          <input type="text" placeholder="🔍 Search..." value={search} onChange={e => setSearch(e.target.value)} className="p-2.5 bg-white border border-slate-200 dark:bg-slate-800 dark:border-slate-700 rounded-xl focus:outline-none text-slate-800 dark:text-white placeholder-slate-400 shadow-sm" />
          <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)} className="p-2.5 bg-white border border-slate-200 rounded-xl dark:bg-slate-800 dark:border-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none shadow-sm">
            <option value="All">Tags</option>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Urgent">Urgent</option>
            <option value="Study">Study</option>
          </select>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="p-2.5 bg-white border border-slate-200 rounded-xl dark:bg-slate-800 dark:border-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none shadow-sm">
            <option value="All">Status</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="p-2.5 bg-white border border-slate-200 rounded-xl dark:bg-slate-800 dark:border-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none shadow-sm">
            <option value="newest">Newest</option>
            <option value="dueDate">Due Date</option>
            <option value="priority">Priority</option>
          </select>
        </div>

        <div className="space-y-3">
          {processed.length === 0 ? (
            <div className="text-center py-10 bg-white rounded-2xl border border-dashed border-slate-200 dark:bg-slate-800 dark:border-slate-700"><p className="text-sm font-medium text-slate-400">Ready when you are, Drop a task above.</p></div>
          ) : (
            processed.map(t => {
              const overdue = t.dueDate && !t.completed && new Date(t.dueDate).setHours(0,0,0,0) < new Date().setHours(0,0,0,0);
              const borderLeft = t.completed ? 'border-l-slate-300' : t.priority === 'High' ? 'border-l-red-500' : t.priority === 'Medium' ? 'border-l-amber-500' : 'border-l-emerald-500';
              return (
                <div key={t.id} className={`flex items-center justify-between p-4 bg-white border border-l-4 rounded-2xl shadow-sm ${borderLeft} ${overdue ? 'border-red-500 bg-red-50/20' : 'dark:bg-slate-800 border-slate-100 dark:border-slate-700/60'} ${t.completed ? 'opacity-45 scale-[0.99]' : ''}`}>
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <input type="checkbox" checked={t.completed} onChange={() => setTasks(tasks.map(item => item.id === t.id ? { ...item, completed: !item.completed } : item))} className="w-5 h-5 accent-blue-600 rounded-lg cursor-pointer flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className={`font-semibold text-sm break-words ${t.completed ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-700 dark:text-white'}`}>{t.text}</p>
                      <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-400 mt-1">{t.category} • {t.priority} {t.dueDate && `• Due: ${t.dueDate}`} {overdue && '(OVERDUE)'}</p>
                    </div>
                  </div>
                  <button onClick={() => setTasks(tasks.filter(item => item.id !== t.id))} className="p-2 bg-rose-50 text-rose-600 text-xs rounded-xl flex-shrink-0">🗑️</button>
                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
}

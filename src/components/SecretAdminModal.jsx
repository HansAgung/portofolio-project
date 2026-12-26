import React, { useState, useMemo } from 'react';
import { X, Plus, Trash2, Copy, Check, Pencil } from 'lucide-react';
import { projects } from '../data/projectData';
import { certificateData } from '../data/certificates';
import * as reviewsMod from '../data/reviewsData';
import * as achievementsMod from '../data/achievementsData';
import * as aiMod from '../data/aiKnowledge';
import * as cardMod from '../data/cardData';
import { forumData } from '../data/forumData';

const toArray = (val) => {
  if (Array.isArray(val)) return val;
  if (val && typeof val === 'object') {
    return Object.entries(val).map(([k, v]) => ({
      id: k,
      title: k,
      description: typeof v === 'string' ? v : JSON.stringify(v),
    }));
  }
  return [];
};

const DATASETS = {
  projectData: {
    label: 'projectData',
    fileName: 'projectData.js',
    exportName: 'projects',
    initial: toArray(projects),
    fields: [
      { key: 'title', placeholder: 'Project Title...' },
      { key: 'category', placeholder: 'Category (e.g. Web, Mobile)...' },
      { key: 'description', placeholder: 'Description...' },
      { key: 'image', placeholder: 'Image URL / Path...' },
      { key: 'link', placeholder: 'URL / Link...' },
    ],
  },
  certificateData: {
    label: 'certificates',
    fileName: 'certificates.js',
    exportName: 'certificateData',
    initial: toArray(certificateData),
    fields: [
      { key: 'title', placeholder: 'Certificate Title...' },
      { key: 'issuer', placeholder: 'Issuer / Organizer...' },
      { key: 'date', placeholder: 'Year / Date...' },
      { key: 'image', placeholder: 'Image URL / Path...' },
      { key: 'description', placeholder: 'Description...' },
    ],
  },
  reviewsData: {
    label: 'reviewsData',
    fileName: 'reviewsData.js',
    exportName: 'reviewsData',
    initial: toArray(Object.values(reviewsMod)[0]),
    fields: [
      { key: 'name', placeholder: 'Reviewer Name...' },
      { key: 'role', placeholder: 'Role / Company...' },
      { key: 'comment', placeholder: 'Review Comment...' },
    ],
  },
  achievementsData: {
    label: 'achievementsData',
    fileName: 'achievementsData.js',
    exportName: 'achievements',
    initial: toArray(Object.values(achievementsMod)[0]),
    fields: [
      { key: 'title', placeholder: 'Achievement Title...' },
      { key: 'description', placeholder: 'Description...' },
    ],
  },
  aiKnowledge: {
    label: 'aiKnowledge',
    fileName: 'aiKnowledge.js',
    exportName: 'aiKnowledge',
    initial: toArray(Object.values(aiMod)[0]),
    fields: [
      { key: 'title', placeholder: 'Topic / Question...' },
      { key: 'description', placeholder: 'Answer / Knowledge...' },
    ],
  },
  cardData: {
    label: 'cardData',
    fileName: 'cardData.js',
    exportName: 'cardData',
    initial: toArray(Object.values(cardMod)[0]),
    fields: [
      { key: 'title', placeholder: 'Card Title...' },
      { key: 'description', placeholder: 'Card Content...' },
    ],
  },
  forumData: {
    label: 'forumData',
    fileName: 'forumData.js',
    exportName: 'forumData',
    initial: toArray(forumData),
    fields: [
      { key: 'category', placeholder: 'Category...' },
      { key: 'title', placeholder: 'Title...' },
      { key: 'date', placeholder: 'Date (YYYY-MM-DD)...' },
      { key: 'summary', placeholder: 'Summary...' },
      { key: 'image', placeholder: 'Image URL / Path...' },
      { key: 'link', placeholder: 'Info / Detail URL...' },
    ],
  },
};

const SecretAdminModal = ({ isOpen, onClose }) => {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState('');
  const [activeKey, setActiveKey] = useState('projectData');
  const [store, setStore] = useState(() => {
    const init = {};
    Object.keys(DATASETS).forEach((k) => {
      init[k] = JSON.parse(JSON.stringify(DATASETS[k].initial));
    });
    return init;
  });
  const [formValues, setFormValues] = useState({});
  const [editingIndex, setEditingIndex] = useState(null);
  const [copied, setCopied] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');
  const [ghRepo, setGhRepo] = useState(() => localStorage.getItem('gh_repo') || '');
  const [ghBranch, setGhBranch] = useState(() => localStorage.getItem('gh_branch') || 'main');
  const [ghToken, setGhToken] = useState(() => localStorage.getItem('gh_token') || '');

  const saveGhConfig = (repo, branch, token) => {
    setGhRepo(repo);
    setGhBranch(branch);
    setGhToken(token);
    localStorage.setItem('gh_repo', repo);
    localStorage.setItem('gh_branch', branch);
    localStorage.setItem('gh_token', token);
  };

  const persistToFile = async (key, nextList) => {
    const ds = DATASETS[key];
    const fileContent = `export const ${ds.exportName} = ${JSON.stringify(nextList, null, 2)};\n`;

    // 1. Try local Vite dev middleware
    if (import.meta.env.DEV) {
      try {
        const base = import.meta.env.BASE_URL || '/';
        const res = await fetch(`${base}__save-data`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fileName: ds.fileName,
            exportName: ds.exportName,
            data: nextList,
          }),
        });
        if (res.ok) {
          setSaveStatus(`Saved to src/data/${ds.fileName}`);
          setTimeout(() => setSaveStatus(''), 3000);
        }
      } catch {
        // Ignore if dev middleware unavailable
      }
    }

    // 2. Try GitHub API Auto-Commit if configured
    if (ghRepo.trim() && ghToken.trim()) {
      try {
        const apiUrl = `https://api.github.com/repos/${ghRepo.trim()}/contents/src/data/${ds.fileName}`;
        const headers = {
          Authorization: `Bearer ${ghToken.trim()}`,
          Accept: 'application/vnd.github+json',
          'Content-Type': 'application/json',
        };
        const getRes = await fetch(`${apiUrl}?ref=${ghBranch.trim() || 'main'}`, { headers });
        const getJson = getRes.ok ? await getRes.json() : {};
        const encoded = btoa(unescape(encodeURIComponent(fileContent)));
        const putRes = await fetch(apiUrl, {
          method: 'PUT',
          headers,
          body: JSON.stringify({
            message: `chore: update src/data/${ds.fileName}`,
            content: encoded,
            sha: getJson.sha,
            branch: ghBranch.trim() || 'main',
          }),
        });
        if (putRes.ok) {
          setSaveStatus(`Committed to GitHub (${ds.fileName})`);
          setTimeout(() => setSaveStatus(''), 3500);
        } else {
          setSaveStatus('GitHub commit failed — check Repo/Token');
        }
      } catch {
        setSaveStatus('GitHub network error');
      }
    }
  };

  const currentDataset = DATASETS[activeKey];
  const currentItems = Array.isArray(store[activeKey]) ? store[activeKey] : [];

  const activeFields = useMemo(() => {
    const sourceItem =
      editingIndex !== null && currentItems[editingIndex]
        ? currentItems[editingIndex]
        : currentItems[0];
    if (sourceItem && typeof sourceItem === 'object') {
      const keys = Object.keys(sourceItem).filter((k) => k !== 'id');
      if (keys.length > 0) {
        return keys.map((k) => ({ key: k, placeholder: `${k}...` }));
      }
    }
    return currentDataset.fields;
  }, [editingIndex, currentItems, currentDataset.fields]);

  if (!isOpen) return null;

  const handleAuth = (e) => {
    e.preventDefault();
    if (password === 'hansagg11') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Password salah.');
    }
  };

  const parseFieldValue = (raw) => {
    const trimmed = (raw || '').trim();
    if (
      (trimmed.startsWith('[') && trimmed.endsWith(']')) ||
      (trimmed.startsWith('{') && trimmed.endsWith('}'))
    ) {
      try {
        return JSON.parse(trimmed);
      } catch {
        return trimmed;
      }
    }
    return trimmed;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const hasValue = activeFields.some((f) => (formValues[f.key] || '').trim());
    if (!hasValue) return;

    if (editingIndex !== null) {
      setStore((prev) => {
        const list = [...(Array.isArray(prev[activeKey]) ? prev[activeKey] : [])];
        const existing = list[editingIndex] || { id: Date.now() };
        const updated = { ...existing };
        activeFields.forEach((f) => {
          updated[f.key] = parseFieldValue(formValues[f.key]);
        });
        list[editingIndex] = updated;
        persistToFile(activeKey, list);
        return { ...prev, [activeKey]: list };
      });
      setEditingIndex(null);
      setFormValues({});
    } else {
      const newItem = { id: Date.now() };
      activeFields.forEach((f) => {
        newItem[f.key] = parseFieldValue(formValues[f.key]);
      });

      setStore((prev) => {
        const nextList = [...(Array.isArray(prev[activeKey]) ? prev[activeKey] : []), newItem];
        persistToFile(activeKey, nextList);
        return {
          ...prev,
          [activeKey]: nextList,
        };
      });
      setFormValues({});
    }
  };

  const handleEdit = (idx) => {
    const item = currentItems[idx];
    if (!item) return;
    const vals = {};
    Object.keys(item)
      .filter((k) => k !== 'id')
      .forEach((k) => {
        const v = item[k];
        vals[k] =
          v === undefined || v === null
            ? ''
            : typeof v === 'object'
              ? JSON.stringify(v)
              : String(v);
      });
    setFormValues(vals);
    setEditingIndex(idx);
  };

  const handleDelete = (idx) => {
    setStore((prev) => {
      const nextList = prev[activeKey].filter((_, i) => i !== idx);
      persistToFile(activeKey, nextList);
      return {
        ...prev,
        [activeKey]: nextList,
      };
    });
  };

  const handleCopyExport = () => {
    const exportName = currentDataset.exportName;
    const code = `export const ${exportName} = ${JSON.stringify(currentItems, null, 2)};`;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-[#fafafa] dark:bg-[#0a0a0a] border border-black/20 dark:border-white/20 text-neutral-950 dark:text-white p-6 md:p-8 max-h-[85vh] overflow-y-auto space-y-6">
        <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-4">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">
            {isAuthenticated ? 'Data Control Mode' : 'Restricted Access'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="text-neutral-500 hover:text-neutral-950 dark:hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {!isAuthenticated ? (
          <form onSubmit={handleAuth} className="space-y-4 max-w-sm">
            <label className="block text-xs font-mono uppercase text-neutral-500">
              Masukkan Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3 py-2 bg-transparent border border-black/20 dark:border-white/20 text-sm focus:outline-none focus:border-black dark:focus:border-white"
              autoFocus
            />
            {error && <p className="text-xs font-mono text-red-500">{error}</p>}
            <button
              type="submit"
              className="px-5 py-2 bg-neutral-950 text-white dark:bg-white dark:text-black text-xs font-mono uppercase tracking-wider"
            >
              Authenticate
            </button>
          </form>
        ) : (
          <div className="space-y-6">
            {/* GitHub Auto-Commit Config */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 border border-black/10 dark:border-white/10 p-3">
              <input
                type="text"
                value={ghRepo}
                onChange={(e) => saveGhConfig(e.target.value, ghBranch, ghToken)}
                placeholder="GitHub Repo (owner/repo)"
                className="px-2.5 py-1.5 bg-transparent border border-black/15 dark:border-white/15 text-[11px] font-mono"
              />
              <input
                type="text"
                value={ghBranch}
                onChange={(e) => saveGhConfig(ghRepo, e.target.value, ghToken)}
                placeholder="Branch (main)"
                className="px-2.5 py-1.5 bg-transparent border border-black/15 dark:border-white/15 text-[11px] font-mono"
              />
              <input
                type="password"
                value={ghToken}
                onChange={(e) => saveGhConfig(ghRepo, ghBranch, e.target.value)}
                placeholder="GitHub PAT (Contents R/W)"
                className="px-2.5 py-1.5 bg-transparent border border-black/15 dark:border-white/15 text-[11px] font-mono"
              />
            </div>

            {/* Dataset Selector */}
            <div className="flex flex-wrap gap-2">
              {Object.keys(DATASETS).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setActiveKey(key);
                    setFormValues({});
                    setEditingIndex(null);
                  }}
                  className={`px-3 py-1.5 text-[11px] font-mono border transition-colors ${
                    activeKey === key
                      ? 'bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-black dark:border-white'
                      : 'border-black/15 dark:border-white/15 text-neutral-600 dark:text-neutral-400'
                  }`}
                >
                  {DATASETS[key].label}
                </button>
              ))}
            </div>

            {/* Dynamic Add / Edit Item Form */}
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {activeFields.map((field) => (
                <div key={field.key} className="space-y-1">
                  <label className="block text-[10px] font-mono uppercase text-neutral-500">
                    {field.key}
                  </label>
                  <input
                    type="text"
                    value={formValues[field.key] || ''}
                    onChange={(e) =>
                      setFormValues((prev) => ({ ...prev, [field.key]: e.target.value }))
                    }
                    placeholder={field.placeholder}
                    className="w-full px-3 py-2 bg-transparent border border-black/20 dark:border-white/20 text-xs"
                  />
                </div>
              ))}
              <div className="md:col-span-2 flex gap-2">
                <button
                  type="submit"
                  className="flex-grow inline-flex items-center justify-center gap-1 px-4 py-2 bg-neutral-950 text-white dark:bg-white dark:text-black text-xs font-mono uppercase"
                >
                  {editingIndex !== null ? (
                    <>
                      <Check size={14} /> Save Changes (#{editingIndex + 1})
                    </>
                  ) : (
                    <>
                      <Plus size={14} /> Add to {currentDataset.label}
                    </>
                  )}
                </button>
                {editingIndex !== null && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingIndex(null);
                      setFormValues({});
                    }}
                    className="px-4 py-2 border border-black/20 dark:border-white/20 text-xs font-mono uppercase"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            {/* Items List with Full Details */}
            <div className="divide-y divide-black/10 dark:divide-white/10 border-t border-b border-black/10 dark:border-white/10 max-h-64 overflow-y-auto">
              {currentItems.map((item, idx) => {
                const entries = Object.entries(item || {}).filter(
                  ([k, v]) => k !== 'id' && v !== undefined && v !== null && v !== ''
                );
                return (
                  <div key={idx} className="py-3 flex items-start justify-between gap-4">
                    <div className="min-w-0 space-y-1">
                      <p className="text-xs font-mono text-neutral-500">#{idx + 1}</p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
                        {entries.map(([k, v]) => (
                          <span key={k} className="truncate max-w-xs">
                            <strong className="font-mono text-[10px] uppercase text-neutral-500 mr-1">
                              {k}:
                            </strong>
                            <span>{typeof v === 'object' ? JSON.stringify(v) : String(v)}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 mt-1">
                      <button
                        type="button"
                        onClick={() => handleEdit(idx)}
                        className="text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
                        aria-label="Edit item"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(idx)}
                        className="text-neutral-400 hover:text-red-500"
                        aria-label="Delete item"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Export JS */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-mono text-neutral-500">
                  Total: {currentItems.length} items
                </span>
                {saveStatus && (
                  <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                    ✓ {saveStatus}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={handleCopyExport}
                className="inline-flex items-center gap-2 px-4 py-2 border border-black/20 dark:border-white/20 text-xs font-mono uppercase hover:border-black dark:hover:border-white"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied JS!' : 'Copy JS Export'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SecretAdminModal;

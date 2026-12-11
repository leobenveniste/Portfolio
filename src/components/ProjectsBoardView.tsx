import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CalendarPlus,
  Check,
  CheckSquare,
  Download,
  GripVertical,
  ImagePlus,
  Kanban,
  MoreVertical,
  Pencil,
  Plus,
  Square,
  Trash2,
  X,
} from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import { Badge, Button, IconButton, Input } from './ui';

export interface BoardTask {
  id: string;
  text: string;
  deadline: string; // YYYY-MM-DD or ''
  done: boolean;
}

export interface BoardProject {
  id: string;
  name: string;
  color: string;
  logoDataUrl?: string;
  tasks: BoardTask[];
}

const STORAGE_KEY = 'lb_projects_board_v1';

const PRESET_COLORS = [
  '#1CE783', // Brand Neon
  '#C5A059', // Gold / Naito
  '#0EA5E9', // Sky / Zonecta
  '#A78BFA', // Violet
  '#FB7185', // Rose
  '#F59E0B', // Amber
];

function loadProjects(): BoardProject[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((p) => ({
      ...p,
      name: typeof p.name === 'string' ? p.name : '',
      color: typeof p.color === 'string' && p.color ? p.color : PRESET_COLORS[0],
      tasks: Array.isArray(p.tasks) ? p.tasks : [],
    }));
  } catch {
    return [];
  }
}

function createId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function readImageAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Invalid image'));
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function nextDateCompact(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + 1));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}${mm}${dd}`;
}

function buildGoogleCalendarUrl(projectName: string, task: BoardTask): string {
  const compactStart = task.deadline.replace(/-/g, '');
  const compactEnd = nextDateCompact(task.deadline);
  const title = projectName ? `[${projectName}] ${task.text}` : task.text;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${compactStart}/${compactEnd}`,
    details: projectName ? `Proyecto: ${projectName}` : '',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function buildIcsContent(projects: BoardProject[]): string {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//LB Portfolio//Projects Board//EN',
    'CALSCALE:GREGORIAN',
  ];

  projects.forEach((project) => {
    project.tasks.forEach((task) => {
      if (!task.deadline || task.done) return;
      const start = task.deadline.replace(/-/g, '');
      const end = nextDateCompact(task.deadline);
      const summary = (project.name ? `[${project.name}] ${task.text}` : task.text).replace(
        /[,;\\]/g,
        ''
      );
      lines.push(
        'BEGIN:VEVENT',
        `UID:${task.id}@lb-projects`,
        `DTSTART;VALUE=DATE:${start}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${summary}`,
        'END:VEVENT'
      );
    });
  });

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

interface EditDraft {
  name: string;
  color: string;
  logoDataUrl?: string;
  isNew?: boolean;
}

type DragPayload =
  | { type: 'task'; projectId: string; taskId: string }
  | { type: 'project'; projectId: string };

export const ProjectsBoardView: React.FC = () => {
  const { lang } = useI18n();
  const isEs = lang === 'es';

  const [projects, setProjects] = useState<BoardProject[]>(loadProjects);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const menuContainerRef = useRef<HTMLDivElement>(null);
  const [editDraft, setEditDraft] = useState<EditDraft>({
    name: '',
    color: PRESET_COLORS[0],
    logoDataUrl: undefined,
  });
  const [taskDrafts, setTaskDrafts] = useState<Record<string, { text: string; deadline: string }>>({});
  const [dragState, setDragState] = useState<DragPayload | null>(null);

  useEffect(() => {
    if (!openMenuId) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuContainerRef.current && !menuContainerRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenuId(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [openMenuId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // ignore storage quota errors
    }
  }, [projects]);

  const hasPendingDeadlines = projects.some((p) =>
    p.tasks.some((t) => Boolean(t.deadline) && !t.done)
  );

  const handleExportIcs = () => {
    const content = buildIcsContent(projects);
    const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'proyectos-deadlines.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCreateProjectColumn = () => {
    const id = createId();
    const defaultColor = PRESET_COLORS[projects.length % PRESET_COLORS.length];
    const newProject: BoardProject = {
      id,
      name: '',
      color: defaultColor,
      logoDataUrl: undefined,
      tasks: [],
    };
    setProjects((prev) => [...prev, newProject]);
    setEditingId(id);
    setEditDraft({
      name: '',
      color: defaultColor,
      logoDataUrl: undefined,
      isNew: true,
    });
  };

  const handleStartEdit = (project: BoardProject) => {
    setEditingId(project.id);
    setEditDraft({
      name: project.name,
      color: project.color || PRESET_COLORS[0],
      logoDataUrl: project.logoDataUrl,
      isNew: false,
    });
  };

  const handleSaveEdit = (e: React.FormEvent, projectId: string) => {
    e.preventDefault();
    const finalName = editDraft.name.trim() || (isEs ? 'Proyecto sin nombre' : 'Untitled project');
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? {
              ...p,
              name: finalName,
              color: editDraft.color,
              logoDataUrl: editDraft.logoDataUrl,
            }
          : p
      )
    );
    setEditingId(null);
  };

  const handleCancelEdit = (project: BoardProject) => {
    if (editDraft.isNew && !project.name.trim() && project.tasks.length === 0) {
      setProjects((prev) => prev.filter((p) => p.id !== project.id));
    }
    setEditingId(null);
  };

  const handleEditLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readImageAsDataUrl(file);
      setEditDraft((prev) => ({ ...prev, logoDataUrl: dataUrl }));
    } catch {
      // ignore
    }
    e.target.value = '';
  };

  const handleDeleteProject = (projectId: string) => {
    if (editingId === projectId) setEditingId(null);
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
  };

  const handleMoveProject = (projectId: string, delta: -1 | 1) => {
    setProjects((prev) => {
      const idx = prev.findIndex((p) => p.id === projectId);
      const targetIdx = idx + delta;
      if (idx < 0 || targetIdx < 0 || targetIdx >= prev.length) return prev;
      const next = [...prev];
      const [moved] = next.splice(idx, 1);
      next.splice(targetIdx, 0, moved);
      return next;
    });
  };

  const getDraft = (projectId: string) => taskDrafts[projectId] ?? { text: '', deadline: '' };

  const updateDraft = (projectId: string, patch: Partial<{ text: string; deadline: string }>) => {
    setTaskDrafts((prev) => ({
      ...prev,
      [projectId]: { ...getDraft(projectId), ...patch },
    }));
  };

  const handleAddTask = (e: React.FormEvent, projectId: string) => {
    e.preventDefault();
    const draft = getDraft(projectId);
    const trimmedText = draft.text.trim();
    if (!trimmedText) return;

    const newTask: BoardTask = {
      id: createId(),
      text: trimmedText,
      deadline: draft.deadline,
      done: false,
    };

    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, tasks: [...p.tasks, newTask] } : p))
    );
    setTaskDrafts((prev) => ({ ...prev, [projectId]: { text: '', deadline: '' } }));
  };

  const handleToggleTask = (projectId: string, taskId: string) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? {
              ...p,
              tasks: p.tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)),
            }
          : p
      )
    );
  };

  const handleDeleteTask = (projectId: string, taskId: string) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId ? { ...p, tasks: p.tasks.filter((t) => t.id !== taskId) } : p
      )
    );
  };

  const handleDropOnProject = (targetProjectId: string) => {
    if (!dragState) return;

    if (dragState.type === 'project') {
      if (dragState.projectId === targetProjectId) {
        setDragState(null);
        return;
      }
      setProjects((prev) => {
        const fromIdx = prev.findIndex((p) => p.id === dragState.projectId);
        const toIdx = prev.findIndex((p) => p.id === targetProjectId);
        if (fromIdx < 0 || toIdx < 0) return prev;
        const next = [...prev];
        const [moved] = next.splice(fromIdx, 1);
        next.splice(toIdx, 0, moved);
        return next;
      });
      setDragState(null);
      return;
    }

    if (dragState.projectId === targetProjectId) {
      setDragState(null);
      return;
    }

    setProjects((prev) => {
      const sourceProject = prev.find((p) => p.id === dragState.projectId);
      const movingTask = sourceProject?.tasks.find((t) => t.id === dragState.taskId);
      if (!movingTask) return prev;

      return prev.map((p) => {
        if (p.id === dragState.projectId) {
          return { ...p, tasks: p.tasks.filter((t) => t.id !== dragState.taskId) };
        }
        if (p.id === targetProjectId) {
          return { ...p, tasks: [...p.tasks, movingTask] };
        }
        return p;
      });
    });

    setDragState(null);
  };

  const getDeadlineStatus = (deadline: string, done: boolean): 'done' | 'overdue' | 'soon' | 'normal' => {
    if (done) return 'done';
    if (!deadline) return 'normal';
    const today = new Date().toISOString().slice(0, 10);
    if (deadline < today) return 'overdue';
    if (deadline === today) return 'soon';
    return 'normal';
  };

  return (
    <div className="w-full min-h-[calc(100vh-73px)] bg-dot-matrix flex flex-col">
      {/* Edge-to-Edge Page Header (consistent with CV, Portfolio, Marca & Workshop) */}
      <div className="w-full px-page-margin pt-12 md:pt-16 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-sm uppercase text-light-primary dark:text-dark-primary">
            {isEs ? 'PROYECTOS · TABLERO & TAREAS' : 'PROJECTS · BOARD & TASKS'}
          </span>
          <h1 className="font-display text-headline-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface">
            {isEs ? 'Tablero de Proyectos' : 'Projects Board'}
            <span className="text-light-primary dark:text-brand-neon">.</span>
          </h1>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {hasPendingDeadlines && (
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={handleExportIcs}
              title={
                isEs
                  ? 'Exportar todos los deadlines (.ics) para importar en Google Calendar'
                  : 'Export all deadlines (.ics) for Google Calendar'
              }
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">
                {isEs ? 'Exportar .ICS' : 'Export .ICS'}
              </span>
            </Button>
          )}

          <Button type="button" variant="primary" size="md" onClick={handleCreateProjectColumn}>
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{isEs ? 'Crear proyecto' : 'Create project'}</span>
          </Button>
        </div>
      </div>

      {/* Edge-to-Edge Trello-like Columns Area */}
      <div className="flex-1 w-full px-page-margin py-6 overflow-x-auto">
        {projects.length === 0 ? (
          <div className="h-full min-h-[360px] flex items-center justify-center">
            <div className="max-w-md w-full p-gutter-xl rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-dashed border-light-outline-variant dark:border-dark-outline-variant text-center flex flex-col items-center gap-3">
              <Kanban className="w-8 h-8 text-light-primary dark:text-brand-neon" aria-hidden="true" />
              <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                {isEs ? 'Sin proyectos todavía' : 'No projects yet'}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {isEs
                  ? 'Hacé clic en "Crear proyecto" para agregar una columna y configurarle nombre, logo y color.'
                  : 'Click "Create project" to add a column and configure its name, logo, and color.'}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-4 pb-4 w-max min-w-full">
            <AnimatePresence initial={false}>
              {projects.map((project, projectIdx) => {
                const draft = getDraft(project.id);
                const doneCount = project.tasks.filter((t) => t.done).length;
                const isEditing = editingId === project.id;
                const accent = isEditing ? editDraft.color : project.color || PRESET_COLORS[0];

                return (
                  <motion.section
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.18 }}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => handleDropOnProject(project.id)}
                    aria-label={project.name || (isEs ? 'Nuevo proyecto' : 'New project')}
                    style={{ borderTopColor: accent, borderTopWidth: '3px' }}
                    className="w-80 shrink-0 rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col max-h-[calc(100vh-195px)]"
                  >
                    {/* Column Header: Edit Mode vs Display Mode */}
                    {isEditing ? (
                      <form
                        onSubmit={(e) => handleSaveEdit(e, project.id)}
                        className="p-3.5 border-b border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-3"
                        style={{ backgroundColor: `${accent}12` }}
                      >
                        <Input
                          type="text"
                          autoFocus
                          value={editDraft.name}
                          onChange={(e) =>
                            setEditDraft((prev) => ({ ...prev, name: e.target.value }))
                          }
                          placeholder={isEs ? 'Nombre del proyecto...' : 'Project name...'}
                          label={isEs ? 'Nombre *' : 'Name *'}
                        />

                        {/* Logo Upload in Edit Mode */}
                        <div className="flex flex-col gap-1.5">
                          <span className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {isEs ? 'Logo (opcional)' : 'Logo (optional)'}
                          </span>
                          <div className="flex items-center gap-2">
                            <label className="flex-1 h-9 px-3 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest hover:border-light-primary dark:hover:border-brand-neon flex items-center justify-center gap-2 cursor-pointer font-mono text-[11px] uppercase text-light-on-surface dark:text-dark-on-surface transition-colors">
                              <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>
                                {editDraft.logoDataUrl
                                  ? isEs
                                    ? 'Cambiar imagen'
                                    : 'Change image'
                                  : isEs
                                    ? 'Subir imagen'
                                    : 'Upload image'}
                              </span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleEditLogoUpload}
                                className="hidden"
                              />
                            </label>
                            {editDraft.logoDataUrl && (
                              <div className="h-9 px-2 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest flex items-center gap-1.5">
                                <img
                                  src={editDraft.logoDataUrl}
                                  alt="Preview"
                                  className="h-5 max-w-[48px] object-contain"
                                />
                                <button
                                  type="button"
                                  onClick={() =>
                                    setEditDraft((prev) => ({ ...prev, logoDataUrl: undefined }))
                                  }
                                  aria-label={isEs ? 'Quitar logo' : 'Remove logo'}
                                  className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-red-500"
                                >
                                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Color Picker in Edit Mode */}
                        <div className="flex flex-col gap-1.5">
                          <span className="font-mono text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {isEs ? 'Color de acento' : 'Accent color'}
                          </span>
                          <div className="h-9 px-2.5 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              {PRESET_COLORS.map((hex) => (
                                <button
                                  key={hex}
                                  type="button"
                                  onClick={() =>
                                    setEditDraft((prev) => ({ ...prev, color: hex }))
                                  }
                                  aria-label={`Color ${hex}`}
                                  aria-pressed={editDraft.color === hex}
                                  className={`w-4 h-4 rounded-full transition-transform ${
                                    editDraft.color === hex
                                      ? 'scale-125 ring-2 ring-light-on-surface dark:ring-white'
                                      : 'opacity-75 hover:opacity-100'
                                  }`}
                                  style={{ backgroundColor: hex }}
                                />
                              ))}
                            </div>
                            <input
                              type="color"
                              value={editDraft.color}
                              onChange={(e) =>
                                setEditDraft((prev) => ({ ...prev, color: e.target.value }))
                              }
                              aria-label={isEs ? 'Color personalizado' : 'Custom color'}
                              className="w-6 h-6 p-0 border-0 bg-transparent cursor-pointer rounded-sm"
                            />
                          </div>
                        </div>

                        {/* Save / Cancel */}
                        <div className="flex items-center gap-2 pt-1">
                          <Button type="submit" variant="primary" size="sm" className="flex-1">
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{isEs ? 'Guardar' : 'Save'}</span>
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => handleCancelEdit(project)}
                          >
                            <X className="w-3.5 h-3.5" aria-hidden="true" />
                          </Button>
                        </div>
                      </form>
                    ) : (
                      <div
                        draggable
                        onDragStart={(e) => {
                          e.stopPropagation();
                          setDragState({ type: 'project', projectId: project.id });
                        }}
                        onDragEnd={() => setDragState(null)}
                        className="p-3.5 border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-2 min-h-[58px] cursor-grab active:cursor-grabbing"
                        style={{ backgroundColor: `${accent}10` }}
                      >
                        {/* Drag Grip + Logo (or Name if no logo) */}
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                          <GripVertical
                            className="w-4 h-4 text-light-on-surface-variant/60 dark:text-dark-on-surface-variant/60 shrink-0"
                            aria-hidden="true"
                          />
                          {project.logoDataUrl ? (
                            <img
                              src={project.logoDataUrl}
                              alt={project.name}
                              title={project.name}
                              className="h-7 max-w-[130px] object-contain"
                            />
                          ) : (
                            <h2 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                              {project.name}
                            </h2>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <Badge variant="tag" className="tabular-nums">
                            <span
                              className="w-2 h-2 rounded-full mr-1.5"
                              style={{ backgroundColor: accent }}
                              aria-hidden="true"
                            />
                            {doneCount}/{project.tasks.length}
                          </Badge>

                          <div
                            className="relative"
                            ref={openMenuId === project.id ? menuContainerRef : undefined}
                          >
                            <IconButton
                              size="sm"
                              onClick={() =>
                                setOpenMenuId((prev) => (prev === project.id ? null : project.id))
                              }
                              aria-label={isEs ? `Opciones de ${project.name}` : `Options for ${project.name}`}
                              aria-expanded={openMenuId === project.id}
                              aria-haspopup="menu"
                              title={isEs ? 'Opciones' : 'Options'}
                            >
                              <MoreVertical className="w-3.5 h-3.5" aria-hidden="true" />
                            </IconButton>

                            <AnimatePresence>
                              {openMenuId === project.id && (
                                <motion.div
                                  role="menu"
                                  initial={{ opacity: 0, y: 4, scale: 0.96 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                                  transition={{ duration: 0.12 }}
                                  className="absolute right-0 mt-1.5 w-48 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low shadow-xl p-1 z-40"
                                >
                                  <button
                                    type="button"
                                    role="menuitem"
                                    onClick={() => {
                                      setOpenMenuId(null);
                                      handleStartEdit(project);
                                    }}
                                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-sm font-mono text-[11px] uppercase text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-primary dark:hover:text-brand-neon transition-colors"
                                  >
                                    <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>{isEs ? 'Editar proyecto' : 'Edit project'}</span>
                                  </button>

                                  {projectIdx > 0 && (
                                    <button
                                      type="button"
                                      role="menuitem"
                                      onClick={() => {
                                        setOpenMenuId(null);
                                        handleMoveProject(project.id, -1);
                                      }}
                                      className="w-full flex items-center gap-2 px-2.5 py-2 rounded-sm font-mono text-[11px] uppercase text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-primary dark:hover:text-brand-neon transition-colors"
                                    >
                                      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                                      <span>{isEs ? 'Mover izquierda' : 'Move left'}</span>
                                    </button>
                                  )}

                                  {projectIdx < projects.length - 1 && (
                                    <button
                                      type="button"
                                      role="menuitem"
                                      onClick={() => {
                                        setOpenMenuId(null);
                                        handleMoveProject(project.id, 1);
                                      }}
                                      className="w-full flex items-center gap-2 px-2.5 py-2 rounded-sm font-mono text-[11px] uppercase text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-primary dark:hover:text-brand-neon transition-colors"
                                    >
                                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                      <span>{isEs ? 'Mover derecha' : 'Move right'}</span>
                                    </button>
                                  )}

                                  <button
                                    type="button"
                                    role="menuitem"
                                    onClick={() => {
                                      setOpenMenuId(null);
                                      handleDeleteProject(project.id);
                                    }}
                                    className="w-full flex items-center gap-2 px-2.5 py-2 rounded-sm font-mono text-[11px] uppercase text-red-500 dark:text-red-400 hover:bg-red-500/10 transition-colors"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>{isEs ? 'Eliminar proyecto' : 'Delete project'}</span>
                                  </button>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Tasks List */}
                    <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
                      {project.tasks.length === 0 ? (
                        <p className="py-4 text-center font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {isEs ? 'Sin tareas' : 'No tasks'}
                        </p>
                      ) : (
                        project.tasks.map((task) => {
                          const status = getDeadlineStatus(task.deadline, task.done);
                          return (
                            <div
                              key={task.id}
                              draggable
                              onDragStart={(e) => {
                                e.stopPropagation();
                                setDragState({ type: 'task', projectId: project.id, taskId: task.id });
                              }}
                              onDragEnd={() => setDragState(null)}
                              style={{ borderLeftColor: accent, borderLeftWidth: '2px' }}
                              className="group p-3 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change cursor-grab active:cursor-grabbing flex flex-col gap-2"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleToggleTask(project.id, task.id)}
                                  className="flex items-start gap-2 text-left flex-1 min-w-0"
                                >
                                  {task.done ? (
                                    <CheckSquare
                                      className="w-4 h-4 mt-0.5 shrink-0"
                                      style={{ color: accent }}
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    <Square
                                      className="w-4 h-4 mt-0.5 text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0"
                                      aria-hidden="true"
                                    />
                                  )}
                                  <span
                                    className={`font-body text-body-md break-words ${
                                      task.done
                                        ? 'line-through text-light-on-surface-variant/60 dark:text-dark-on-surface-variant/60'
                                        : 'text-light-on-surface dark:text-dark-on-surface'
                                    }`}
                                  >
                                    {task.text}
                                  </span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleDeleteTask(project.id, task.id)}
                                  aria-label={isEs ? 'Eliminar tarea' : 'Delete task'}
                                  className="opacity-60 group-hover:opacity-100 text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-red-500 transition-opacity shrink-0"
                                >
                                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              </div>

                              {task.deadline && (
                                <div className="flex items-center justify-between gap-2 pl-6">
                                  <div className="flex items-center gap-1.5">
                                    <Calendar
                                      className="w-3 h-3 shrink-0 text-light-on-surface-variant dark:text-dark-on-surface-variant"
                                      aria-hidden="true"
                                    />
                                    <span
                                      className={`font-mono text-[11px] tabular-nums ${
                                        status === 'overdue'
                                          ? 'text-red-500 dark:text-red-400 font-semibold'
                                          : status === 'soon'
                                            ? 'text-[#C5A059] font-semibold'
                                            : status === 'done'
                                              ? 'text-light-primary dark:text-brand-neon'
                                              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                                      }`}
                                    >
                                      {task.deadline}
                                    </span>
                                  </div>

                                  <a
                                    href={buildGoogleCalendarUrl(project.name, task)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title={
                                      isEs
                                        ? 'Agregar a Google Calendar'
                                        : 'Add to Google Calendar'
                                    }
                                    aria-label={
                                      isEs
                                        ? 'Agregar a Google Calendar'
                                        : 'Add to Google Calendar'
                                    }
                                    className="opacity-70 group-hover:opacity-100 text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-brand-neon transition-colors"
                                  >
                                    <CalendarPlus className="w-3.5 h-3.5" aria-hidden="true" />
                                  </a>
                                </div>
                              )}
                            </div>
                          );
                        })
                      )}
                    </div>

                    {/* Add Task Form */}
                    <form
                      onSubmit={(e) => handleAddTask(e, project.id)}
                      className="p-3 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-2"
                    >
                      <Input
                        type="text"
                        value={draft.text}
                        onChange={(e) => updateDraft(project.id, { text: e.target.value })}
                        placeholder={isEs ? 'Nueva tarea...' : 'New task...'}
                        aria-label={isEs ? 'Texto de la tarea' : 'Task text'}
                      />
                      <div className="flex items-center gap-2">
                        <div className="flex-1">
                          <Input
                            type="date"
                            value={draft.deadline}
                            onChange={(e) => updateDraft(project.id, { deadline: e.target.value })}
                            aria-label={isEs ? 'Fecha límite' : 'Deadline date'}
                          />
                        </div>
                        <Button type="submit" variant="secondary" size="md" className="shrink-0">
                          <Plus className="w-4 h-4" aria-hidden="true" />
                          <span>{isEs ? 'Agregar' : 'Add'}</span>
                        </Button>
                      </div>
                    </form>
                  </motion.section>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { DeadlineAlert } from '../types';
import {
  Calendar,
  Clock,
  Bell,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Plus,
  Sparkles,
  Trash2,
  Zap,
  Info
} from 'lucide-react';

import { PortalModalItem } from './ApplicationPortalModal';

interface DeadlinesViewProps {
  deadlines: DeadlineAlert[];
  onToggleSubscription: (id: string) => void;
  onAddCustomDeadline: (deadline: DeadlineAlert) => void;
  onOpenPortalModal?: (item: PortalModalItem) => void;
}

export const DeadlinesView: React.FC<DeadlinesViewProps> = ({
  deadlines,
  onToggleSubscription,
  onAddCustomDeadline,
  onOpenPortalModal,
}) => {
  const [filterType, setFilterType] = useState<string>('All');
  const [showAddModal, setShowAddModal] = useState<boolean>(false);

  // New Custom Deadline Form State
  const [newTitle, setNewTitle] = useState('');
  const [newOrg, setNewOrg] = useState('');
  const [newType, setNewType] = useState<'Application Deadline' | 'Exam Date'>('Application Deadline');
  const [newDate, setNewDate] = useState('');

  const filteredDeadlines = deadlines.filter((d) => {
    if (filterType === 'Urgent') return d.daysRemaining <= 7;
    if (filterType === 'Subscribed') return d.subscribed;
    return true;
  });

  const handleCreateDeadline = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDate) return;

    const targetDate = new Date(newDate);
    const today = new Date();
    const diffTime = targetDate.getTime() - today.getTime();
    const daysRemaining = Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

    const created: DeadlineAlert = {
      id: `custom-${Date.now()}`,
      title: newTitle,
      organization: newOrg || 'Personal Schedule',
      type: newType,
      date: newDate,
      daysRemaining,
      urgent: daysRemaining <= 7,
      category: 'User Added',
      actionUrl: '#',
      subscribed: true,
    };

    onAddCustomDeadline(created);
    setNewTitle('');
    setNewOrg('');
    setNewDate('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-[#1e293b] rounded-2xl p-6 text-white shadow-sm border border-slate-800 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-2">
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-widest">
            <Zap className="w-4 h-4 text-amber-400" />
            Exam Deadline & Notification Alert System
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            Upcoming Exam Schedules & Application Deadlines
          </h1>
          <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-normal">
            Never miss a government or private recruitment closing date. Subscribe to deadline notifications, track countdown timers, and sync exam schedules directly to your personal calendar.
          </p>
        </div>
      </div>

      {/* Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-4 text-slate-900 shadow-sm">
        <div className="flex items-center gap-2">
          {['All', 'Urgent (< 7 Days)', 'Subscribed Alerts'].map((label) => {
            const key = label.startsWith('Urgent') ? 'Urgent' : label.startsWith('Subscribed') ? 'Subscribed' : 'All';
            const isActive = filterType === key;
            return (
              <button
                key={key}
                onClick={() => setFilterType(key)}
                className={`text-xs font-bold px-3.5 py-1.5 rounded-xl border transition-all ${
                  isActive
                    ? 'bg-blue-950 text-white border-blue-950 shadow-sm'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-blue-950 hover:bg-slate-100'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-950 hover:bg-slate-900 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all shadow-sm flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          Add Custom Exam Reminder
        </button>
      </div>

      {/* Deadlines Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDeadlines.map((item) => (
          <div
            key={item.id}
            className={`bg-white border rounded-2xl p-5 text-slate-900 shadow-sm transition-all relative flex flex-col justify-between gap-4 ${
              item.urgent
                ? 'border-red-300 hover:border-red-400'
                : 'border-slate-200 hover:border-blue-300'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded border border-slate-200">
                  {item.category}
                </span>

                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 ${
                    item.urgent
                      ? 'bg-red-50 text-red-600 border border-red-200'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {item.urgent && <AlertTriangle className="w-3 h-3 text-red-500" />}
                  {item.type}
                </span>
              </div>

              <div>
                <h3 className="font-bold text-sm text-slate-900 leading-snug">{item.title}</h3>
                <p className="text-xs text-slate-500 font-medium mt-1">{item.organization}</p>
              </div>

              {/* Countdown Tile */}
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold block">Scheduled Date</span>
                  <span className="font-bold text-slate-800 text-xs flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-500" />
                    {item.date}
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-400 font-semibold block">Time Left</span>
                  <span
                    className={`font-black text-sm ${
                      item.daysRemaining <= 3
                        ? 'text-red-600 animate-pulse'
                        : item.daysRemaining <= 7
                        ? 'text-amber-600'
                        : 'text-green-600'
                    }`}
                  >
                    {item.daysRemaining} Days
                  </span>
                </div>
              </div>
            </div>

            {/* Notification Subscription Toggle Button */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                onClick={() => onToggleSubscription(item.id)}
                className={`flex-1 text-xs font-bold px-3 py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 border ${
                  item.subscribed
                    ? 'bg-green-50 text-green-700 border-green-200'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-blue-600'
                }`}
              >
                <Bell className={`w-3.5 h-3.5 ${item.subscribed ? 'text-green-600 fill-green-600' : ''}`} />
                <span>{item.subscribed ? 'Alert Subscribed' : 'Set Notification Alert'}</span>
              </button>

              {item.actionUrl && (
                <button
                  onClick={() => {
                    if (onOpenPortalModal) {
                      onOpenPortalModal({
                        title: item.title,
                        organization: item.organization,
                        type: 'Job Application',
                        applyUrl: item.actionUrl,
                        details: {
                          lastDate: item.date
                        }
                      });
                    } else {
                      window.open(item.actionUrl, '_blank', 'noopener,noreferrer');
                    }
                  }}
                  className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl border border-slate-200 transition-all"
                  title="Official Portal & Apply"
                >
                  <ExternalLink className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add Custom Reminder Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateDeadline}
            className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 text-slate-900 space-y-4 shadow-2xl relative"
          >
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Bell className="w-5 h-5 text-amber-500" />
              Add Personal Exam Reminder
            </h3>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Exam or Job Name *</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. UPSC Prelims / GATE Exam 2026"
                className="w-full bg-slate-50 text-xs px-3 py-2.5 rounded-xl border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500 font-medium"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Organization (Optional)</label>
              <input
                type="text"
                value={newOrg}
                onChange={(e) => setNewOrg(e.target.value)}
                placeholder="e.g. UPSC / IIT Delhi / Bank"
                className="w-full bg-slate-50 text-xs px-3 py-2.5 rounded-xl border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500 font-medium"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Type</label>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as any)}
                className="w-full bg-slate-50 text-xs px-3 py-2.5 rounded-xl border border-slate-200 text-slate-900 focus:outline-none font-medium"
              >
                <option value="Application Deadline">Application Deadline</option>
                <option value="Exam Date">Exam Date</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Deadline Date *</label>
              <input
                type="date"
                required
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="w-full bg-slate-50 text-xs px-3 py-2.5 rounded-xl border border-slate-200 text-slate-900 focus:outline-none focus:border-blue-500 font-medium"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-4 py-2 rounded-xl transition-all border border-slate-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all shadow-sm"
              >
                Save Reminder
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

import { useEffect, useState, type FormEvent } from 'react';
import { Plus, Pencil, Trash2, ArrowUp, ArrowDown, ArrowLeft } from 'lucide-react';
import {
  adminDeleteFaq,
  adminFetchAllFaqs,
  adminUpdateFaqOrder,
  adminUpsertFaq,
  type AdminFaqRecord,
} from '../../../lib/adminService';
import { ConfirmDialog, StatusBanner } from '../../../components/admin/AdminShared';

export function FaqsModule() {
  const [faqs, setFaqs] = useState<AdminFaqRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<AdminFaqRecord | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminFaqRecord | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [banner, setBanner] = useState<{ type: 'success' | 'error'; message: string }>({
    type: 'success',
    message: '',
  });

  const loadFaqs = async () => {
    setLoading(true);
    try {
      setFaqs(await adminFetchAllFaqs());
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to load FAQs.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadFaqs();
  }, []);

  const handleSave = async (e: FormEvent, publishState: boolean) => {
    e.preventDefault();
    if (!editing || !editing.question.trim() || !editing.answer.trim()) {
      setBanner({ type: 'error', message: 'Question and Answer are required.' });
      return;
    }
    setSaving(true);
    try {
      await adminUpsertFaq({
        ...editing,
        question: editing.question.trim(),
        answer: editing.answer.trim(),
        published: publishState,
      });
      setBanner({ type: 'success', message: 'FAQ saved.' });
      setEditing(null);
      await loadFaqs();
    } catch (err) {
      setBanner({
        type: 'error',
        message: err instanceof Error ? err.message : 'Save failed.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleMove = async (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= faqs.length) return;
    const a = faqs[index];
    const b = faqs[target];
    if (!a.id || !b.id) return;
    try {
      await Promise.all([
        adminUpdateFaqOrder(a.id, b.sort_order),
        adminUpdateFaqOrder(b.id, a.sort_order),
      ]);
      await loadFaqs();
    } catch (err) {
      setBanner({ type: 'error', message: err instanceof Error ? err.message : 'Reorder failed.' });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget?.id) return;
    setDeleting(true);
    try {
      await adminDeleteFaq(deleteTarget.id);
      setDeleteTarget(null);
      setBanner({ type: 'success', message: 'FAQ deleted.' });
      await loadFaqs();
    } catch (err) {
      setBanner({ type: 'error', message: err instanceof Error ? err.message : 'Delete failed.' });
    } finally {
      setDeleting(false);
    }
  };

  const inputClass =
    'w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--text-primary)]';

  if (editing) {
    return (
      <div className="space-y-5 max-w-2xl">
        <button
          type="button"
          onClick={() => setEditing(null)}
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to FAQs</span>
        </button>

        <h1 className="font-display text-2xl font-bold">
          {editing.id ? 'Edit FAQ' : 'Add FAQ'}
        </h1>

        <form onSubmit={(e) => void handleSave(e, true)} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Question *</label>
            <input
              type="text"
              value={editing.question}
              onChange={(e) => setEditing({ ...editing, question: e.target.value })}
              className={inputClass}
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium">Answer *</label>
            <textarea
              rows={4}
              value={editing.answer}
              onChange={(e) => setEditing({ ...editing, answer: e.target.value })}
              className={inputClass}
              required
            />
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              disabled={saving}
              onClick={(e) => void handleSave(e, false)}
              className="min-h-[44px] px-5 rounded-xl text-sm font-semibold border border-[var(--border-strong)] cursor-pointer"
            >
              Save Draft
            </button>
            <button
              type="submit"
              disabled={saving}
              className="min-h-[44px] px-6 rounded-xl text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] cursor-pointer"
            >
              {saving ? 'Saving...' : 'Publish FAQ'}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">FAQs</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Add, edit, delete, and reorder Services page FAQs.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              question: '',
              answer: '',
              published: true,
              sort_order: faqs.length + 1,
            })
          }
          className="min-h-[44px] px-4 rounded-xl inline-flex items-center gap-2 text-sm font-semibold bg-[#111318] text-[#F5F3ED] dark:bg-[#C9F36B] dark:text-[#111318] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add FAQ</span>
        </button>
      </div>

      <StatusBanner
        type={banner.type}
        message={banner.message}
        onDismiss={() => setBanner({ ...banner, message: '' })}
      />

      {loading ? (
        <p className="text-sm text-[var(--text-secondary)]">Loading FAQs...</p>
      ) : (
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={faq.id ?? idx}
              className="rounded-2xl p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-bold text-sm sm:text-base">{faq.question}</h3>
                  {!faq.published && (
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-[var(--bg-secondary)] text-[var(--text-secondary)]">
                      Draft
                    </span>
                  )}
                </div>
                <p className="text-xs text-[var(--text-secondary)] line-clamp-2">{faq.answer}</p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => void handleMove(idx, -1)}
                  disabled={idx === 0}
                  aria-label="Move up"
                  className="min-h-[40px] px-2.5 rounded-xl border border-[var(--border-subtle)] disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => void handleMove(idx, 1)}
                  disabled={idx === faqs.length - 1}
                  aria-label="Move down"
                  className="min-h-[40px] px-2.5 rounded-xl border border-[var(--border-subtle)] disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(faq)}
                  aria-label={`Edit ${faq.question}`}
                  className="min-h-[40px] px-3 rounded-xl border border-[var(--border-subtle)] cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(faq)}
                  aria-label={`Delete ${faq.question}`}
                  className="min-h-[40px] px-3 rounded-xl text-red-500 border border-[var(--border-subtle)] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete FAQ?"
        message={`This will permanently delete "${deleteTarget?.question}".`}
        loading={deleting}
        onConfirm={() => void handleDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

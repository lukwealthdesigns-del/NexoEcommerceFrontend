import { useEffect, useState } from 'react';
import { AlertTriangle, HelpCircle, Info } from 'lucide-react';
import { registerDialog } from '../../lib/dialog';

const DANGER = /delete|remove|cancel|disqualif|suspend|ban|reject|refund|block|send ₦|send N/i;

export default function DialogHost() {
  const [dialog, setDialog] = useState(null);
  const [text, setText] = useState('');

  useEffect(() => {
    registerDialog((request) => new Promise((resolve) => { setText(request.defaultValue || ''); setDialog({ ...request, resolve }); }));
  }, []);

  if (!dialog) return null;
  const { kind, message, title, resolve } = dialog;
  const danger = kind === 'confirm' && DANGER.test(`${title || ''} ${message}`);
  const Icon = danger ? AlertTriangle : kind === 'alert' ? Info : HelpCircle;
  const finish = (result) => { setDialog(null); resolve(result); };
  const cancelled = kind === 'prompt' ? null : false;

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onKeyDown={(e) => e.key === 'Escape' && finish(cancelled)}>
      <form role="alertdialog" aria-modal="true" aria-labelledby="dialog-title" aria-describedby="dialog-message"
        onSubmit={(e) => { e.preventDefault(); finish(kind === 'prompt' ? text : true); }}
        className="w-full max-w-sm rounded-3xl bg-white dark:bg-gray-800 p-6 text-center shadow-2xl">
        <span className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full ${danger ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-[#ff6b35]'}`}>
          <Icon className="h-7 w-7" aria-hidden="true" />
        </span>
        <h2 id="dialog-title" className="text-lg font-bold text-gray-900 dark:text-white">{title || (kind === 'prompt' ? 'Add details' : kind === 'alert' ? 'Notice' : 'Please confirm')}</h2>
        <p id="dialog-message" className="mt-2 whitespace-pre-line text-sm text-gray-600 dark:text-gray-300">{message}</p>
        {kind === 'prompt' && <textarea autoFocus required rows={3} value={text} onChange={(e) => setText(e.target.value)} aria-label={message} className="input-field mt-4" />}
        <div className="mt-6 flex gap-3">
          {kind !== 'alert' && <button type="button" onClick={() => finish(cancelled)} className="flex-1 rounded-xl border border-gray-300 dark:border-gray-600 py-3 font-semibold text-gray-700 dark:text-gray-200">Cancel</button>}
          <button type="submit" autoFocus={kind !== 'prompt'} className={`flex-1 rounded-xl py-3 font-semibold text-white ${danger ? 'bg-red-600 hover:bg-red-700' : 'bg-[#ff6b35] hover:bg-[#e85a28]'}`}>
            {kind === 'alert' ? 'OK' : 'Confirm'}
          </button>
        </div>
      </form>
    </div>
  );
}

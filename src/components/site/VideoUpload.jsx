import { useEffect, useRef, useState } from 'react';
import { Video, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { ghost } from '../../lib/ui';
import { clearVideoUploadState, getVideoUploadState, startProductVideoUpload, subscribeVideoUpload } from '../../services/videoUploadManager';

// Upload runs in a module-level manager, so navigating to another route does
// not abort it. The component can reconnect to an in-progress upload later.
export default function VideoUpload({ productId, onDone }) {
  const picker = useRef(null);
  const notified = useRef(false);
  const [job, setJob] = useState(() => getVideoUploadState(productId));

  useEffect(() => {
    setJob(getVideoUploadState(productId));
    return subscribeVideoUpload(productId, setJob);
  }, [productId]);

  useEffect(() => {
    if (job?.status === 'success' && !notified.current) {
      notified.current = true;
      toast.success(job.data?.message || 'Video uploaded successfully');
      onDone?.();
    }
    if (job?.status === 'error') toast.error(job.error || 'Video upload failed');
  }, [job?.status, job?.error]);

  const upload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (file.size > 100 * 1024 * 1024) return toast.error('The video must be 100 MB or smaller');
    if (!/^video\/(mp4|quicktime|webm)$/.test(file.type)) return toast.error('Choose an MP4, MOV or WEBM video');
    notified.current = false;
    try {
      await startProductVideoUpload(productId, file);
    } catch {
      // Error is surfaced through the persistent upload state above.
    }
  };

  const uploading = ['uploading', 'processing'].includes(job?.status);
  const progress = Number.isFinite(job?.progress) ? job.progress : null;

  return (
    <div className="min-w-0">
      <input ref={picker} type="file" accept="video/mp4,video/quicktime,video/webm" className="hidden" onChange={upload} />
      <button type="button" className={ghost} disabled={uploading} onClick={() => picker.current?.click()}>
        {uploading ? <Loader2 className="mr-1 h-4 w-4 animate-spin" aria-hidden="true" /> : job?.status === 'success' ? <CheckCircle2 className="mr-1 h-4 w-4" aria-hidden="true" /> : job?.status === 'error' ? <AlertCircle className="mr-1 h-4 w-4" aria-hidden="true" /> : <Video className="mr-1 h-4 w-4" aria-hidden="true" />}
        {uploading ? (job?.status === 'processing' ? 'Processing video…' : progress === null ? 'Uploading…' : `Uploading ${progress}%`) : job?.status === 'success' ? 'Video uploaded' : job?.status === 'error' ? 'Retry video' : 'Video'}
      </button>
      {uploading && (
        <div className="mt-2 min-w-36" role="status" aria-live="polite">
          <div className="h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
            {progress === null
              ? <div className="h-full w-1/3 animate-pulse rounded-full bg-brand-orange" />
              : <div className="h-full rounded-full bg-brand-orange transition-[width] duration-200" style={{ width: `${progress}%` }} />}
          </div>
          <p className="mt-1 text-xs text-gray-500">{job?.status === 'processing' ? 'Upload received · finishing video storage in the background' : progress === null ? 'Uploading in the background' : `${progress}% uploaded · You can continue browsing`}</p>
        </div>
      )}
      {job?.status === 'error' && <p className="mt-1 max-w-xs text-xs text-red-600">{job.error}</p>}
      {job?.status === 'success' && <button type="button" onClick={() => { clearVideoUploadState(productId); setJob(null); }} className="mt-1 text-xs font-semibold text-gray-500">Dismiss</button>}
    </div>
  );
}

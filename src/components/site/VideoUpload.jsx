import { useRef, useState } from 'react';
import { Video } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../services/api';
import { ghost } from '../../lib/ui';

// Adds or replaces the video on an existing listing. Sellers' changes go back through review.
export default function VideoUpload({ productId, onDone }) {
  const picker = useRef(null);
  const [progress, setProgress] = useState(null);

  const upload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (file.size > 100 * 1024 * 1024) return toast.error('The video must be 100 MB or smaller');
    const form = new FormData();
    form.append('video', file);
    setProgress(0);
    try {
      const { data } = await api.post(`/products/${productId}/video`, form, {
        onUploadProgress: (e) => e.total && setProgress(Math.round((100 * e.loaded) / e.total)),
      });
      toast.success(data.message);
      onDone?.();
    } catch (error) { toast.error(getErrorMessage(error)); }
    finally { setProgress(null); }
  };

  return (
    <>
      <input ref={picker} type="file" accept="video/mp4,video/quicktime,video/webm" className="hidden" onChange={upload} />
      <button type="button" className={ghost} disabled={progress !== null} onClick={() => picker.current.click()}>
        <Video className="h-4 w-4 mr-1" aria-hidden="true" />{progress === null ? 'Video' : `${progress}%`}
      </button>
    </>
  );
}

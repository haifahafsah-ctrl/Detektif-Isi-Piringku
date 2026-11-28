import React, { useEffect, useRef, useState } from 'react';
import { Link2, Trash2, Upload, Video } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { setTutorialMediaActive } from '../utils/soundEffects';

function toEmbedVideoUrl(rawUrl: string): { type: 'iframe' | 'video'; src: string } | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;

    if (parsed.hostname.includes('youtube.com')) {
      const v = parsed.searchParams.get('v');
      if (v) return { type: 'iframe', src: `https://www.youtube.com/embed/${v}` };
      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.split('/')[2];
        if (id) return { type: 'iframe', src: `https://www.youtube.com/embed/${id}` };
      }
      if (parsed.pathname.startsWith('/embed/')) {
        return { type: 'iframe', src: parsed.toString() };
      }
    }

    if (parsed.hostname === 'youtu.be') {
      const id = parsed.pathname.replace('/', '');
      if (id) return { type: 'iframe', src: `https://www.youtube.com/embed/${id}` };
    }

    if (parsed.hostname.includes('drive.google.com')) {
      const match = parsed.pathname.match(/\/file\/d\/([^/]+)/);
      if (match?.[1]) {
        return { type: 'iframe', src: `https://drive.google.com/file/d/${match[1]}/preview` };
      }
    }

    if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(parsed.pathname)) {
      return { type: 'video', src: parsed.toString() };
    }

    return { type: 'iframe', src: parsed.toString() };
  } catch {
    return null;
  }
}

export const TutorialVideoPlayer: React.FC = () => {
  const { state, updateState } = useLearning();
  const [urlDraft, setUrlDraft] = useState(state.tutorialVideoUrl || '');
  const [localVideoUrl, setLocalVideoUrl] = useState<string | null>(null);
  const [localFileName, setLocalFileName] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const embedVideo = toEmbedVideoUrl(state.tutorialVideoUrl || '');
  const hasVideo = Boolean(localVideoUrl || embedVideo);

  useEffect(() => {
    return () => {
      setTutorialMediaActive(false);
      if (localVideoUrl) {
        URL.revokeObjectURL(localVideoUrl);
      }
    };
  }, [localVideoUrl]);

  const loadSelectedFile = (file: File) => {
    if (!file.type.startsWith('video/') && !/\.(mp4|mov|webm|ogg)$/i.test(file.name)) {
      setErrorMsg('Pilih file video yang valid (.mp4, .mov, .webm, atau .ogg).');
      return;
    }
    if (localVideoUrl) {
      URL.revokeObjectURL(localVideoUrl);
    }
    const blobUrl = URL.createObjectURL(file);
    setLocalVideoUrl(blobUrl);
    setLocalFileName(file.name);
    setErrorMsg('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      loadSelectedFile(file);
    }
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      loadSelectedFile(file);
    }
  };

  const handleSaveUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = urlDraft.trim();
    if (!cleaned) {
      setErrorMsg('Masukkan tautan video terlebih dahulu.');
      return;
    }
    const parsed = toEmbedVideoUrl(cleaned);
    if (!parsed) {
      setErrorMsg('Format tautan tidak valid. Gunakan URL diawali https:// atau http://');
      return;
    }
    if (localVideoUrl) {
      URL.revokeObjectURL(localVideoUrl);
      setLocalVideoUrl(null);
      setLocalFileName('');
    }
    setErrorMsg('');
    updateState((prev) => ({
      ...prev,
      tutorialVideoUrl: cleaned,
    }));
  };

  const handleClear = () => {
    if (localVideoUrl) {
      URL.revokeObjectURL(localVideoUrl);
      setLocalVideoUrl(null);
      setLocalFileName('');
    }
    setUrlDraft('');
    setErrorMsg('');
    setTutorialMediaActive(false);
    updateState((prev) => ({
      ...prev,
      tutorialVideoUrl: '',
    }));
  };

  return (
    <section
      id="video-tutorial"
      className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E2D24]">
            Video Tutorial Penggunaan Website
          </h2>
          <p className="text-[#4A5D50] mt-1 text-[15px]">
            Unggah video panduan penggunaan website pembelajaran Detektif Isi Piringku pada kolom di
            bawah ini.
          </p>
        </div>

        {hasVideo && (
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE6DC] bg-[#FAF8F3] hover:bg-[#F1F6F1] text-xs font-semibold text-[#35483C] cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Ganti Video</span>
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#F2BDCE] bg-[#FCE4EC]/50 hover:bg-[#FCE4EC] text-xs font-semibold text-[#7D2443] cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Hapus</span>
            </button>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="video/mp4,video/quicktime,video/webm,video/ogg,video/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {hasVideo ? (
        <div className="space-y-2.5">
          <div className="rounded-2xl overflow-hidden border border-[#DCE6DC] bg-black">
            {localVideoUrl ? (
              <video
                src={localVideoUrl}
                controls
                playsInline
                onPlay={() => setTutorialMediaActive(true)}
                onPause={() => setTutorialMediaActive(false)}
                onEnded={() => setTutorialMediaActive(false)}
                className="w-full aspect-video bg-black"
              />
            ) : embedVideo?.type === 'video' ? (
              <video
                src={embedVideo.src}
                controls
                playsInline
                onPlay={() => setTutorialMediaActive(true)}
                onPause={() => setTutorialMediaActive(false)}
                onEnded={() => setTutorialMediaActive(false)}
                className="w-full aspect-video bg-black"
              />
            ) : embedVideo ? (
              <iframe
                src={embedVideo.src}
                title="Video Tutorial Penggunaan Website Detektif Isi Piringku"
                className="w-full aspect-video border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : null}
          </div>
          {localFileName && (
            <p className="text-xs text-[#4A5D50]">
              File terunggah: <strong className="text-[#1E2D24]">{localFileName}</strong>
            </p>
          )}
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`rounded-2xl border-2 border-dashed p-6 sm:p-8 transition-colors space-y-6 ${
            isDragging
              ? 'border-[#3D7A55] bg-[#E9F3EC]'
              : 'border-[#C5DEC9] bg-[#FAF8F3]'
          }`}
        >
          <div className="flex flex-col items-center justify-center text-center space-y-3 py-2">
            <div className="w-14 h-14 rounded-2xl bg-[#E9F3EC] text-[#255238] flex items-center justify-center">
              <Video className="w-7 h-7" />
            </div>
            <div className="space-y-1 max-w-md">
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#1E2D24]">
                Unggah Video Tutorial
              </h3>
              <p className="text-sm text-[#4A5D50]">
                Seret file video ke sini atau klik tombol di bawah untuk memilih video dari
                perangkat Anda (.mp4, .mov, .webm).
              </p>
            </div>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-sm font-bold transition-colors cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>Pilih File Video</span>
            </button>
          </div>

          <form
            onSubmit={handleSaveUrl}
            className="pt-4 border-t border-[#DCE6DC] space-y-2.5"
          >
            <label
              htmlFor="tutorial-video-url"
              className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#35483C]"
            >
              <Link2 className="w-4 h-4 text-[#3D7A55]" />
              <span>Atau tempelkan tautan video (YouTube / Google Drive / MP4):</span>
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                id="tutorial-video-url"
                type="url"
                value={urlDraft}
                onChange={(e) => {
                  setUrlDraft(e.target.value);
                  setErrorMsg('');
                }}
                placeholder="https://www.youtube.com/watch?v=... atau https://drive.google.com/file/d/..."
                className="flex-1 rounded-xl border border-[#C5DEC9] bg-white px-3.5 py-2.5 text-sm text-[#1E2D24] focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl border border-[#C5DEC9] bg-white hover:bg-[#E9F3EC] text-sm font-bold text-[#255238] transition-colors cursor-pointer shrink-0"
              >
                Simpan Tautan
              </button>
            </div>
          </form>

          {errorMsg && (
            <p className="text-xs sm:text-sm font-semibold text-[#8C2B4D] text-center">
              {errorMsg}
            </p>
          )}
        </div>
      )}
    </section>
  );
};

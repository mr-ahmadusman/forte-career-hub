import { UploadCloud, FileText, X } from "lucide-react";
import { useRef, useState } from "react";

export function ResumeUploadBox({ onFile }: { onFile?: (f: File | null) => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [drag, setDrag] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const validate = (f: File) => {
    const ok = /\.(pdf|docx)$/i.test(f.name);
    if (!ok) return "Only PDF or DOCX files are supported.";
    if (f.size > 5 * 1024 * 1024) return "Max file size is 5MB.";
    return "";
  };

  const accept = (f: File) => {
    const err = validate(f);
    if (err) {
      setError(err);
      return;
    }
    setError("");
    setFile(f);
    setProgress(0);
    onFile?.(f);
    const t = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(t);
          return 100;
        }
        return p + 8;
      });
    }, 60);
  };

  const clear = () => {
    setFile(null);
    setProgress(0);
    onFile?.(null);
  };

  return (
    <div>
      <div
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          const f = e.dataTransfer.files?.[0];
          if (f) accept(f);
        }}
        onClick={() => inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition ${
          drag ? "border-[#003152] bg-[#ADDFF1]/30" : "border-azure-light bg-azure-soft hover:bg-[#ADDFF1]/20"
        }`}
      >
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-[#003152] shadow-md">
          <UploadCloud className="h-6 w-6" />
        </div>
        <div className="mt-3 font-display text-lg font-semibold text-[#003152]">Drop your resume here</div>
        <div className="mt-1 text-sm text-slate-600">PDF or DOCX, up to 5MB</div>
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.docx"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && accept(e.target.files[0])}
        />
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      {file && (
        <div className="mt-3 rounded-xl border border-azure-light bg-white p-3 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#ADDFF1] text-[#003152]">
              <FileText className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-[#003152]">{file.name}</div>
              <div className="text-xs text-slate-500">{(file.size / 1024).toFixed(0)} KB</div>
            </div>
            <button onClick={clear} className="rounded-lg p-1 text-slate-500 hover:bg-slate-100">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full azure-gradient transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}
    </div>
  );
}

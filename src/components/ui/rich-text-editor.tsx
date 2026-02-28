"use client";

import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";
import { cn } from "@/lib/utils";

const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
  loading: () => (
    <div className="h-[400px] w-full rounded-2xl animate-pulse flex items-center justify-center border border-muted/50">
      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground italic">
        Igniting Editor Terminal...
      </span>
    </div>
  ),
});

interface RichTextEditorProps {
  value: string;
  onChange: (content: string) => void;
  className?: string;
  placeholder?: string;
}

const modules = {
  toolbar: [
    [{ header: [1, 2, 3, 4, 5, 6, false] }],
    [{ font: [] }],
    [{ size: ["small", false, "large", "huge"] }],
    ["bold", "italic", "underline", "strike"],
    [{ color: [] }, { background: [] }],
    [{ script: "sub" }, { script: "super" }],
    [{ list: "ordered" }, { list: "bullet" }],
    [{ indent: "-1" }, { indent: "+1" }],
    [{ direction: "rtl" }],
    [{ align: [] }],
    ["blockquote", "code-block"],
    ["link", "image", "video"],
    ["clean"],
  ],
};

const formats = [
  "header",
  "font",
  "size",
  "bold",
  "italic",
  "underline",
  "strike",
  "color",
  "background",
  "script",
  "list",
  "indent",
  "direction",
  "align",
  "blockquote",
  "code-block",
  "link",
  "image",
  "video",
];

export function RichTextEditor({
  value,
  onChange,
  className,
  placeholder = "Start writing your culinary masterpiece...",
}: RichTextEditorProps) {
  return (
    <div className={cn("quill-editor-wrapper", className)}>
      <ReactQuill
        theme="snow"
        value={value}
        onChange={onChange}
        modules={modules}
        formats={formats}
        placeholder={placeholder}
        className="h-full min-h-[400px] mb-12"
      />

      {/* GLOBAL STYLES */}
      <style jsx global>{`
        /* Toolbar */
        .quill-editor-wrapper .ql-toolbar.ql-snow {
          border: none !important;
          background: rgba(var(--muted), 0.05);
          border-radius: 1.5rem 1.5rem 0 0;
          padding: 1.25rem;
          border-bottom: 1px solid rgba(var(--border), 0.5) !important;
        }

        /* Editor Container */
        .quill-editor-wrapper .ql-container.ql-snow {
          border: none !important;
          font-family: inherit;
          font-size: 1.125rem;
          line-height: 1.8;
          color: hsl(var(--foreground));
          background: rgba(var(--muted), 0.03);
          border-radius: 0 0 1.5rem 1.5rem;
        }

        /* Editor Body */
        .quill-editor-wrapper .ql-editor {
          min-height: 400px;
          padding: 2rem;
        }

        /* Placeholder */
        .quill-editor-wrapper .ql-editor.ql-blank::before {
          color: rgba(var(--muted-foreground), 0.5);
          font-style: italic;
          left: 2rem;
        }

        /* Toolbar Button Hover / Active Background */
        .quill-editor-wrapper .ql-snow.ql-toolbar button:hover,
        .quill-editor-wrapper .ql-snow.ql-toolbar button.ql-active,
        .quill-editor-wrapper .ql-snow.ql-toolbar .ql-picker-label:hover,
        .quill-editor-wrapper .ql-snow.ql-toolbar .ql-picker-label.ql-active {
          background: rgba(var(--muted), 0.15) !important;
          border-radius: 0.5rem;
        }

        /* Stroke Icons (list, align, link etc.) */
        .quill-editor-wrapper .ql-snow.ql-toolbar button:hover .ql-stroke,
        .quill-editor-wrapper .ql-snow.ql-toolbar button.ql-active .ql-stroke,
        .quill-editor-wrapper .ql-snow.ql-toolbar .ql-picker-item:hover .ql-stroke,
        .quill-editor-wrapper .ql-snow.ql-toolbar .ql-picker-item.ql-selected .ql-stroke {
          stroke: hsl(var(--primary)) !important;
        }

        /* 🔥 FIX: Fill Icons (Bold, Italic, Underline) */
        .quill-editor-wrapper .ql-snow.ql-toolbar button svg {
          fill: hsl(var(--foreground)) !important;
        }

        .quill-editor-wrapper .ql-snow.ql-toolbar button:hover svg,
        .quill-editor-wrapper .ql-snow.ql-toolbar button.ql-active svg {
          fill: hsl(var(--primary)) !important;
        }

        /* Active Button Border */
        .quill-editor-wrapper .ql-snow.ql-toolbar button.ql-active {
          border: 1px solid hsl(var(--primary) / 0.25) !important;
        }
      `}</style>
    </div>
  );
}
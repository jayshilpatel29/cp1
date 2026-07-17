"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, FileText, Trash2, BookOpen, Clock, Download, CheckCircle, FileCode, FileImage } from "lucide-react";
import { cn, formatDate } from "@/lib/utils";

interface MockDoc {
  id: string;
  name: string;
  type: "pdf" | "docx" | "txt" | "code" | "image";
  size: string;
  date: string;
  summary?: string;
  keyPoints?: string[];
}

export default function DocumentsPage() {
  const [docs, setDocs] = useState<MockDoc[]>([
    {
      id: "1",
      name: "Operating_Systems_Syllabus.pdf",
      type: "pdf",
      size: "2.4 MB",
      date: new Date().toISOString().split("T")[0],
      summary: "This document outlines the core chapters of computer operating systems, covering semaphores, process states, virtual memory paging, and deadlock resolution rules.",
      keyPoints: [
        "Four conditions of deadlock: Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait.",
        "Semaphore primitives and signaling routines.",
        "Virtual memory paging vs fragmentation."
      ]
    },
    {
      id: "2",
      name: "landing_page_design_spec.docx",
      type: "docx",
      size: "1.1 MB",
      date: new Date().toISOString().split("T")[0],
      summary: "UI design directives for the Nexus startup page. Specifies v4 tailwind elements, HSL curated colors, transparent sticky navbar scrolling overlays, and Framer Motion stagger values.",
      keyPoints: [
        "Background must feel elegant and calming without distracting the user.",
        "Accent tokens include Blush Pink (#F8BBD0) and Lavender (#D8B4FE).",
        "Absolutely no hacker green or navy cyberpunk branding is permitted."
      ]
    }
  ]);

  const [dragActive, setDragActive] = useState(false);
  const [selectedDocId, setSelectedDocId] = useState<string | null>("1");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDocs(docs.filter((d) => d.id !== id));
    if (selectedDocId === id) setSelectedDocId(null);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      simulateUpload(e.dataTransfer.files[0].name);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      simulateUpload(e.target.files[0].name);
    }
  };

  const simulateUpload = (fileName: string) => {
    setIsUploading(true);
    // Simulate upload delay
    setTimeout(() => {
      setIsUploading(false);
      setUploadSuccess(true);

      const ext = fileName.split(".").pop()?.toLowerCase() || "txt";
      let docType: MockDoc["type"] = "txt";
      if (ext === "pdf") docType = "pdf";
      else if (ext === "docx" || ext === "doc") docType = "docx";
      else if (ext === "js" || ext === "ts" || ext === "py" || ext === "cpp") docType = "code";
      else if (ext === "png" || ext === "jpg" || ext === "jpeg") docType = "image";

      const newDoc: MockDoc = {
        id: Math.random().toString(36).substring(2, 9),
        name: fileName,
        type: docType,
        size: "450 KB",
        date: new Date().toISOString().split("T")[0],
        summary: `Nexus scanned and compiled an analysis summary for ${fileName}. The file introduces structural sections ready for question answers or study flashcards.`,
        keyPoints: [
          "Primary sections index compiled.",
          "Core keyword definitions categorized.",
          "Ready to answer custom questions or summarize paragraphs."
        ]
      };

      setDocs((prev) => [newDoc, ...prev]);
      setSelectedDocId(newDoc.id);

      setTimeout(() => {
        setUploadSuccess(false);
      }, 3000);
    }, 1500);
  };

  const getDocIcon = (type: MockDoc["type"]) => {
    switch (type) {
      case "pdf": return <FileText className="text-error" size={18} />;
      case "docx": return <BookOpen className="text-rose" size={18} />;
      case "code": return <FileCode className="text-lavender" size={18} />;
      case "image": return <FileImage className="text-gold" size={18} />;
      default: return <FileText className="text-text-secondary/70" size={18} />;
    }
  };

  const selectedDoc = docs.find((d) => d.id === selectedDocId);

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto">
      
      {/* 1. Header */}
      <div className="select-none">
        <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-text">Documents</h1>
        <p className="text-xs sm:text-sm text-text-secondary font-light">
          Drop textbook drafts, specifications or images. Generate revision notes and index terms instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left 5 columns: Upload area + Files list */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Upload Dropzone */}
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            className={cn(
              "relative border-2 border-dashed rounded-3xl p-8 flex flex-col items-center justify-center text-center gap-3 transition-all duration-300 bg-white/30 backdrop-blur-[2px] cursor-pointer min-h-[160px]",
              dragActive ? "border-rose bg-rose/5" : "border-border/80 hover:border-rose/30 hover:bg-white/50"
            )}
          >
            <input
              type="file"
              onChange={handleFileInput}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              accept=".pdf,.docx,.doc,.txt,.js,.ts,.py,.cpp,.png,.jpg,.jpeg"
            />
            {isUploading ? (
              <div className="flex flex-col items-center gap-2 select-none animate-pulse">
                <UploadCloud className="text-rose animate-bounce" size={24} />
                <span className="text-xs font-bold text-text">Analyzing file metadata...</span>
              </div>
            ) : uploadSuccess ? (
              <div className="flex flex-col items-center gap-2 select-none text-success">
                <CheckCircle size={24} />
                <span className="text-xs font-bold">Document uploaded successfully!</span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 select-none">
                <UploadCloud className="text-rose/70" size={24} />
                <span className="text-xs font-bold text-text">Drag & drop files here</span>
                <span className="text-[9px] text-text-secondary font-medium uppercase tracking-wider">
                  PDF, DOCX, TXT, CODE OR IMAGES (MAX 10MB)
                </span>
              </div>
            )}
          </div>

          {/* List of files */}
          <div className="glass border border-white/60 p-4 rounded-3xl shadow-soft">
            <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-text-secondary/60 mb-3 px-1">
              Document Library
            </h3>
            
            {docs.length === 0 ? (
              <p className="text-xs text-text-secondary font-light text-center py-8">
                Your library is empty. Upload a file above.
              </p>
            ) : (
              <div className="flex flex-col gap-2.5 max-h-[300px] overflow-y-auto pr-1">
                {docs.map((doc) => {
                  const isSelected = doc.id === selectedDocId;
                  return (
                    <div
                      key={doc.id}
                      onClick={() => setSelectedDocId(doc.id)}
                      className={cn(
                        "group p-3 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-all duration-150 shadow-soft",
                        isSelected
                          ? "bg-rose/10 border-rose/30 text-rose"
                          : "bg-white/40 border-border/40 hover:bg-white/80 hover:border-rose/25"
                      )}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {getDocIcon(doc.type)}
                        <span className="text-xs font-bold text-text truncate max-w-[140px] sm:max-w-[200px]">
                          {doc.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[9px] text-text-secondary/70 font-semibold uppercase select-none">
                          {doc.size}
                        </span>
                        <button
                          onClick={(e) => handleDelete(doc.id, e)}
                          className="p-1 hover:bg-black/5 rounded text-error/80 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                          title="Remove file"
                        >
                          <Trash2 size={10} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right 7 columns: Document summary & answers visualization */}
        <div className="lg:col-span-7 glass border border-white/60 p-6 rounded-3xl shadow-soft min-h-[420px] flex flex-col justify-between">
          {selectedDoc ? (
            <div className="flex flex-col gap-6">
              
              {/* Document stats */}
              <div className="border-b border-border pb-4 flex justify-between items-center gap-4 select-none">
                <div>
                  <h3 className="font-heading font-extrabold text-base text-text">
                    {selectedDoc.name}
                  </h3>
                  <div className="flex items-center gap-3 text-[10px] text-text-secondary font-medium mt-1">
                    <span className="flex items-center gap-1"><Clock size={10} /> {selectedDoc.date}</span>
                    <span>Type: {selectedDoc.type.toUpperCase()}</span>
                  </div>
                </div>
                <button
                  className="p-2 border border-border/80 rounded-xl hover:bg-pearl text-text-secondary hover:text-text cursor-pointer transition-colors"
                  title="Download File"
                >
                  <Download size={14} />
                </button>
              </div>

              {/* Summary */}
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-rose">
                  Scanning Summary
                </span>
                <p className="text-xs sm:text-sm text-text-secondary font-light leading-relaxed whitespace-pre-wrap">
                  {selectedDoc.summary}
                </p>
              </div>

              {/* Core takeaways list */}
              {selectedDoc.keyPoints && (
                <div className="flex flex-col gap-3">
                  <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-rose">
                    Key Points Extracted
                  </span>
                  <div className="flex flex-col gap-2.5">
                    {selectedDoc.keyPoints.map((pt, idx) => (
                      <div key={idx} className="flex gap-2.5 items-start">
                        <span className="w-5 h-5 rounded-full bg-rose/10 text-rose text-[10px] font-bold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <p className="text-xs text-text-secondary font-light leading-relaxed">
                          {pt}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-16">
              <FileText size={48} className="text-text-secondary/20" />
              <p className="text-xs text-text-secondary font-light">Select a file from library to view details.</p>
            </div>
          )}

          {selectedDoc && (
            <div className="border-t border-border/50 pt-5 mt-6 flex justify-end gap-3 select-none">
              <button className="px-5 py-2.5 bg-rose text-white text-xs font-semibold rounded-full hover:shadow-hover hover:scale-102 transition-all cursor-pointer">
                Export to Notes
              </button>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}

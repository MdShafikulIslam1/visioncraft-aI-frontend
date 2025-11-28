import { CodeEditor } from '@/components/CodeEditor';
import { MermaidViewer } from '@/components/MermaidViewer';
import { _3DStyleArchitectureMap } from '@/mermaidData';
import { useState } from 'react';

const Index = () => {
  const [mermaidCode, setMermaidCode] = useState(_3DStyleArchitectureMap);

  // Download handler for SVG
  const handleDownload = () => {
    const svg = document.getElementById('mermaid-svg');
    if (!svg) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'diagram.svg';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-background">
      <header className="border-b border-border bg-card">
        <div className="px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Mermaid <span className="text-primary">Visualizer</span>
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Create beautiful diagrams with live preview
            </p>
          </div>
          <button
            className="px-4 py-2 rounded bg-primary text-white hover:bg-primary/80 transition"
            onClick={handleDownload}
          >
            Download SVG
          </button>
        </div>
      </header>
      
      <main className="flex-1 flex overflow-hidden">
        <div className="w-full md:w-1/2 border-r border-border">
          <CodeEditor value={mermaidCode} onChange={setMermaidCode} />
        </div>
        
        <div className="hidden md:block w-1/2 bg-preview-bg">
          <div className="h-full flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-border bg-card">
              <h2 className="text-lg font-semibold text-foreground">Preview</h2>
            </div>
            <div className="flex-1 overflow-auto">
              <MermaidViewer chart={mermaidCode} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
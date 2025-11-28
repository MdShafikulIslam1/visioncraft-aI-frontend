import mermaid from 'mermaid';
import { useEffect, useRef } from 'react';

interface MermaidViewerProps {
  chart: string;
}

export const MermaidViewer = ({ chart }: MermaidViewerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false, 
      securityLevel: "loose",
      theme: 'dark',
      themeVariables: {
        primaryColor: '#38bdf8',
        primaryTextColor: '#f0f9ff',
        primaryBorderColor: '#0ea5e9',
        lineColor: '#38bdf8',
        secondaryColor: '#1e293b',
        tertiaryColor: '#0f172a',
        background: '#1e293b',
        mainBkg: '#1e293b',
        secondBkg: '#0f172a',
        textColor: '#f0f9ff',
        fontSize: '16px',
      },
    });
  }, []);

  useEffect(() => {
    if (!containerRef.current || !chart) return;

    const id = `mermaid-${Date.now()}`;
    containerRef.current.innerHTML = "";

    mermaid.render(id, chart)
      .then(({ svg }) => {
        containerRef.current!.innerHTML = svg;
      })
      .catch((err) => {
        console.error("Mermaid render error:", err);
        containerRef.current!.innerHTML =
          `<div class="text-red-500 p-4">Invalid Mermaid syntax</div>`;
      });

  }, [chart]);

  return (
    <div
      id="mermaid-svg"
      ref={containerRef}
      className="w-full h-full p-8 overflow-auto"
    />
  );
};
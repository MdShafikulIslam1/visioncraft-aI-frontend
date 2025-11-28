import { Textarea } from '@/components/ui/textarea';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export const CodeEditor = ({ value, onChange }: CodeEditorProps) => {
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between p-4 border-b border-border bg-card">
        <h2 className="text-lg font-semibold text-foreground">Mermaid Code</h2>
        <span className="text-xs text-muted-foreground font-mono">Live Preview</span>
      </div>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 resize-none font-mono text-sm bg-code-bg border-0 rounded-none focus-visible:ring-0 focus-visible:ring-offset-0 p-4"
        placeholder="Enter your Mermaid diagram code here..."
      />
    </div>
  );
};

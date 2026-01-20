import React from 'react';
import Editor from '@monaco-editor/react';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language?: string;
  height?: string;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
value,
onChange,
language = 'json',
height = '400px',
}) => {
return (
<Editor
height={height}
language={language}
value={value}
onChange={value => onChange(value || '')}
theme="vs-dark"
options={{
minimap: { enabled: false },
fontSize: 14,
lineNumbers: 'on',
scrollBeyondLastLine: false,
automaticLayout: true,
}}
/>
);
};
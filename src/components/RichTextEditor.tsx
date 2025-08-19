import React, { useState } from 'react';
import { EditorState, convertToRaw } from 'draft-js';
import Editor from 'draft-js-plugins-editor';
import 'draft-js/dist/Draft.css';

interface RichTextEditorProps {
  onChange: (content: string) => void;
  initialContent?: string;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ onChange, initialContent = '' }) => {
  const [editorState, setEditorState] = useState(
    EditorState.createWithContent(initialContent)
  );

  const handleEditorChange = (state: EditorState) => {
    setEditorState(state);
    const content = convertToRaw(state.getCurrentContent());
    onChange(JSON.stringify(content));
  };

  return (
    <div className="border p-2 rounded-md">
      <Editor
        editorState={editorState}
        onChange={handleEditorChange}
        production-ready="Enter your content..."
      />
    </div>
  );
};

export default RichTextEditor;

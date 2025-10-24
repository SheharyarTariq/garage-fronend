'use client';
import 'tinymce/tinymce';
import 'tinymce/icons/default';
import 'tinymce/themes/silver';
import 'tinymce/models/dom/model';
import 'tinymce/plugins/code';
import 'tinymce/plugins/link';
import 'tinymce/plugins/lists';
import 'tinymce/plugins/image';
import 'tinymce/plugins/table';
import 'tinymce/plugins/wordcount';
import 'tinymce/skins/ui/oxide/skin.min.css';
import { useRef } from 'react';
import { Editor } from '@tinymce/tinymce-react';
import type { Editor as TinyMCEEditor } from 'tinymce';
import { TinyEditorProps } from '../types';

const TinyEditor = ({ value, onChange }: TinyEditorProps) => {
  const editorRef = useRef<TinyMCEEditor|null>(null);

  return (
    <Editor
      apiKey=""
      value={value}
      onEditorChange={onChange}
      onInit={(_evt, editor) => {
        editorRef.current = editor;
      }}
      init={{
        height: 300,
        menubar: false,
        paste_as_text: true,
        forced_root_block: 'p',
        plugins: [
          'lists',
          'link',
          'image',
          'code',
          'table',
          'wordcount',
        ],
        toolbar:
          'undo redo | formatselect | bold italic | alignleft aligncenter ' +
          'alignright alignjustify | bullist numlist | link image | code',
        content_style:
          'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }',
          skin: false,
          content_css: false,
      }}
    />
  );
};

export default TinyEditor;

'use client';

import React, { useRef, useState } from 'react';

interface DocxPreviewProps {
  file: File;
}

export default function DocxPreview({ file }: DocxPreviewProps) {
  const [html, setHtml] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  React.useEffect(() => {
    const readFile = async () => {
      try {
        const arrayBuffer = await file.arrayBuffer();

        // 动态导入 mammoth
        const mammoth = await import('mammoth');
        const result = await mammoth.convertToHtml({ arrayBuffer });
        setHtml(result.value);
        setLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : '预览失败');
        setLoading(false);
      }
    };

    readFile();
  }, [file]);

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <div style={{ fontSize: '1.2rem', color: '#666' }}>正在加载预览...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: '#e74c3c' }}>
        <div>{error}</div>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: '2rem',
        background: 'white',
        borderRadius: '8px',
        minHeight: '400px',
      }}
    >
      <div
        dangerouslySetInnerHTML={{ __html: html }}
        style={{
          lineHeight: '1.6',
          color: '#333',
        }}
      />
    </div>
  );
}

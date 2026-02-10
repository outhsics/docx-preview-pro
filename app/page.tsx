import FileUpload from '@/components/FileUpload';

export default function Home() {
  return (
    <main style={{ padding: '2rem 0' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1
          style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '0.5rem',
            textShadow: '2px 2px 4px rgba(0, 0, 0, 0.1)',
          }}
        >
          📄 DOCX 文件上传与预览
        </h1>
        <p style={{ color: 'white', fontSize: '1.1rem', opacity: 0.9 }}>
          支持 .docx 格式文档的实时预览
        </p>
      </div>
      <FileUpload />
    </main>
  );
}

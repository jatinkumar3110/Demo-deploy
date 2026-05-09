"use client";

import { Viewer, Worker } from '@react-pdf-viewer/core';
import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout';
import '@react-pdf-viewer/core/lib/styles/index.css';
import '@react-pdf-viewer/default-layout/lib/styles/index.css';

export default function Page() {
  // default layout plugin provides toolbar with search, zoom, download, navigation
  const defaultLayoutPluginInstance = defaultLayoutPlugin();

  // The PDF file should be placed in the `public` folder and named `document.pdf`.
  // Example: public/document.pdf
  const fileUrl = '/document.pdf';

  return (
    <main className="viewer-wrapper">
      <Worker workerUrl="https://unpkg.com/pdfjs-dist@2.16.105/build/pdf.worker.min.js">
        <div className="h-full w-full">
          <div className="h-full" style={{ height: '100vh' }}>
            <Viewer fileUrl={fileUrl} plugins={[defaultLayoutPluginInstance]} />
          </div>
        </div>
      </Worker>
    </main>
  );
}

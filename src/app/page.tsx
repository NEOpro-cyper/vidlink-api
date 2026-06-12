export default function Home() {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: "#09090b", color: "#e4e4e7", fontFamily: "system-ui, -apple-system, sans-serif" }}>
        <div style={{ maxWidth: 640, margin: "0 auto", padding: "3rem 1rem" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "0.5rem" }}>VidLink API</h1>
          <p style={{ color: "#a1a1aa", marginBottom: "2rem" }}>Pass a TMDB ID, get stream JSON.</p>

          <div style={{ background: "#18181b", border: "1px solid #27272a", borderRadius: 12, padding: "1.5rem", marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "0.75rem" }}>
              <span style={{ background: "#059669", color: "#fff", fontSize: 12, fontWeight: 700, padding: "2px 8px", borderRadius: 4 }}>GET</span>
              <span style={{ fontSize: "1.1rem", fontWeight: 600 }}>Movie</span>
            </div>
            <code style={{ display: "block", background: "#09090b", border: "1px solid #27272a", borderRadius: 8, padding: "0.75rem 1rem", fontSize: 14, color: "#34d399", marginBottom: "0.75rem", wordBreak: "break-all" }}>
              /api/movie/&#123;tmdb_id&#125;
            </code>
            <p style={{ color: "#a1a1aa", fontSize: 14, margin: 0 }}>Example: <code style={{ color: "#d4d4d8" }}>/api/movie/533535</code></p>
          </div>

          <div style={{ background: "#18181b", border: "1px solid #27272a", borderRadius: 12, padding: "1.5rem", marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "0.75rem" }}>
              <span style={{ background: "#2563eb", color: "#fff", fontSize: 12, fontWeight: 700, padding: "2px 8px", borderRadius: 4 }}>GET</span>
              <span style={{ fontSize: "1.1rem", fontWeight: 600 }}>TV Show</span>
            </div>
            <code style={{ display: "block", background: "#09090b", border: "1px solid #27272a", borderRadius: 8, padding: "0.75rem 1rem", fontSize: 14, color: "#60a5fa", marginBottom: "0.75rem", wordBreak: "break-all" }}>
              /api/tv/&#123;tmdb_id&#125;/&#123;season&#125;/&#123;episode&#125;
            </code>
            <p style={{ color: "#a1a1aa", fontSize: 14, margin: 0 }}>Example: <code style={{ color: "#d4d4d8" }}>/api/tv/124364/1/1</code></p>
          </div>

          <div style={{ background: "#18181b", border: "1px solid #27272a", borderRadius: 12, padding: "1.5rem" }}>
            <p style={{ fontSize: "0.9rem", fontWeight: 600, marginTop: 0 }}>Response shape</p>
            <pre style={{ background: "#09090b", border: "1px solid #27272a", borderRadius: 8, padding: "0.75rem 1rem", fontSize: 12, color: "#a1a1aa", overflow: "auto" }}>
{`{
  "sourceId": "flixbackup",
  "stream": {
    "id": "primary",
    "type": "hls",
    "playlist": "https://...playlist.m3u8",
    "flags": ["cors-allowed"],
    "captions": [...],
    "TTL": 10800
  }
}`}
            </pre>
          </div>
        </div>
      </body>
    </html>
  );
}

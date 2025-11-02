export default function Settings() {
  return (
    <div className="prose prose-invert max-w-3xl">
      <h1>Settings & Deployment</h1>
      <p>This app uses serverless functions to keep API keys secure. Configure environment variables in your Netlify project per <code>.env.example</code>.</p>
      <ol>
        <li>Create a new site on Netlify, connect your Git repo.</li>
        <li>Set env vars: <code>OPENAI_API_KEY</code>, <code>REPLICATE_API_TOKEN</code>, <code>ELEVENLABS_API_KEY</code> (and optional Supabase).</li>
        <li>Build command: <code>npm run build</code>, Publish dir: <code>dist</code>.</li>
      </ol>
    </div>
  )
}

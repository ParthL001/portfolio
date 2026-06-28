const Background = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Dot grid */}
      <div className="absolute inset-0 grid-pattern opacity-60" />

      {/* Top radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 45% at 50% -5%, rgba(37,99,235,0.09), transparent)',
        }}
      />

      {/* Blob 1 — top-left */}
      <div
        className="blob absolute -top-40 -left-40 w-[500px] h-[500px] opacity-[0.07]"
        style={{ background: 'radial-gradient(circle, #2563EB, #7C3AED)' }}
      />

      {/* Blob 2 — mid-right */}
      <div
        className="blob-2 absolute top-1/2 -right-60 w-[450px] h-[450px] opacity-[0.05]"
        style={{ background: 'radial-gradient(circle, #7C3AED, #2563EB)' }}
      />

      {/* Blob 3 — bottom-center */}
      <div
        className="blob-3 absolute -bottom-60 left-1/3 w-[400px] h-[400px] opacity-[0.06]"
        style={{ background: 'radial-gradient(circle, #2563EB, #06B6D4)' }}
      />

      {/* Bottom vignette */}
      <div
        className="absolute bottom-0 left-0 right-0 h-64"
        style={{
          background: 'linear-gradient(to top, #09090B 0%, transparent 100%)',
        }}
      />
    </div>
  )
}

export default Background

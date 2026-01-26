export default function LoadingState() {
    return (
        <div className="page-container content-wrapper">
            <div className="hero-section">
                <div className="hero-card">
                    <div className="hero-header">
                        <h1 className="hero-title">Loading...</h1>
                        <p className="hero-subtitle">Please wait while we fetch your recipes</p>
                    </div>
                </div>
            </div>

            <div className="recipe-grid">
                {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="recipe-card">
                        <div className="recipe-card-header">
                            <div style={{ height: '1.5rem', background: 'var(--muted)', borderRadius: '4px', marginBottom: '0.5rem' }} />
                            <div style={{ height: '1rem', width: '60px', background: 'var(--muted)', borderRadius: '4px' }} />
                        </div>
                        <div className="recipe-card-content">
                            <div className="recipe-card-meta">
                                <div style={{ height: '1rem', width: '80px', background: 'var(--muted)', borderRadius: '4px' }} />
                                <div style={{ height: '1rem', width: '60px', background: 'var(--muted)', borderRadius: '4px' }} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
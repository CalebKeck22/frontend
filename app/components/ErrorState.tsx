import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps {
    error: string;
    onRetry?: () => void;
}

export default function ErrorState({ error, onRetry }: ErrorStateProps) {
    return (
        <div className="page-container content-wrapper">
            <div className="hero-card" style={{ maxWidth: '32rem', margin: '0 auto' }}>
                <div className="hero-header">
                    <AlertTriangle style={{
                        height: '3rem',
                        width: '3rem',
                        color: 'var(--destructive)',
                        margin: '0 auto 1rem'
                    }} />
                    <h1 className="hero-title" style={{ color: 'var(--destructive)' }}>
                        Something went wrong
                    </h1>
                    <p className="hero-subtitle">{error}</p>
                    {onRetry && (
                        <Button onClick={onRetry} variant="outline" style={{ marginTop: '1rem' }}>
                            <RefreshCw style={{ height: '1rem', width: '1rem' }} />
                            Try Again
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
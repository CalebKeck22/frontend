import * as React from "react"

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'secondary' | 'outline' | 'destructive';
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
    ({ variant = 'default', style, children, ...props }, ref) => {
        const getVariantStyle = () => {
            const variants = {
                default: {
                    backgroundColor: 'var(--primary)',
                    color: 'var(--primary-foreground)',
                },
                secondary: {
                    backgroundColor: 'var(--secondary)',
                    color: 'var(--secondary-foreground)',
                },
                outline: {
                    backgroundColor: 'transparent',
                    border: '1px solid var(--accent)',
                    color: 'var(--accent)',
                },
                destructive: {
                    backgroundColor: 'var(--destructive)',
                    color: 'var(--destructive-foreground)',
                }
            };

            return variants[variant];
        };

        return (
            <div
                ref={ref}
                style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    borderRadius: '9999px',
                    padding: '0.125rem 0.625rem',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    transition: 'all 0.2s ease',
                    width: 'fit-content',
                    flexShrink: 0,
                    flexGrow: 0,
                    ...getVariantStyle(),
                    ...style
                }}
                {...props}
            >
                {children}
            </div>
        );
    }
)
Badge.displayName = "Badge"

export { Badge }
import * as React from "react"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
    size?: 'default' | 'sm' | 'lg' | 'icon';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ variant = 'default', size = 'default', style, onMouseEnter, onMouseLeave, children, ...props }, ref) => {
        const [isHovered, setIsHovered] = React.useState(false);

        const getButtonStyle = () => {
            const baseStyle = {
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 'var(--radius)',
                fontSize: '0.875rem',
                fontWeight: '500',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                textDecoration: 'none',
                gap: '0.5rem'
            };

            const variants = {
                default: {
                    backgroundColor: 'var(--primary)',
                    color: 'var(--primary-foreground)',
                },
                outline: {
                    backgroundColor: 'transparent',
                    border: '1px solid var(--border)',
                    color: 'var(--foreground)',
                },
                ghost: {
                    backgroundColor: 'transparent',
                    color: 'var(--accent)',
                },
                secondary: {
                    backgroundColor: 'var(--secondary)',
                    color: 'var(--secondary-foreground)',
                },
                destructive: {
                    backgroundColor: 'var(--destructive)',
                    color: 'var(--destructive-foreground)',
                },
                link: {
                    backgroundColor: 'transparent',
                    color: 'var(--primary)',
                    textDecoration: 'underline',
                }
            };

            const sizes = {
                default: {
                    height: '2.5rem',
                    padding: '0 1rem',
                },
                sm: {
                    height: '2rem',
                    padding: '0 0.75rem',
                },
                lg: {
                    height: '3rem',
                    padding: '0 1.5rem',
                },
                icon: {
                    height: '2.5rem',
                    width: '2.5rem',
                    padding: '0',
                }
            };

            const hoverStyles = {
                ghost: { backgroundColor: 'rgba(29, 125, 0, 0.1)' }, outline: { borderColor: 'var(--accent)', color: 'var(--accent)' },
                default: { opacity: '0.9' },
                secondary: { opacity: '0.9' },
                destructive: { opacity: '0.9' },
                link: { opacity: '0.9' }
            };

            return {
                ...baseStyle,
                ...variants[variant],
                ...sizes[size],
                ...(isHovered ? hoverStyles[variant] : {})
            };
        };

        return (
            <button
                ref={ref}
                style={{
                    ...getButtonStyle(),
                    ...style
                }}
                onMouseEnter={(e) => {
                    setIsHovered(true);
                    onMouseEnter?.(e);
                }}
                onMouseLeave={(e) => {
                    setIsHovered(false);
                    onMouseLeave?.(e);
                }}
                {...props}
            >
                {children}
            </button>
        );
    }
)
Button.displayName = "Button"

export { Button }
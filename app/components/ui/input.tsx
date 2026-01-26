import * as React from "react"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> { }

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ style, ...props }, ref) => {
        return (
            <input
                ref={ref}
                style={{
                    display: 'flex',
                    height: '2.5rem',
                    width: '100%',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--border)',
                    backgroundColor: 'var(--background)',
                    padding: '0 0.75rem',
                    fontSize: '0.875rem',
                    color: 'var(--foreground)',
                    outline: 'none',
                    transition: 'border-color 0.2s ease',
                    ...style
                }}
                onFocus={(e) => {
                    e.target.style.borderColor = 'var(--accent)';
                }}
                onBlur={(e) => {
                    e.target.style.borderColor = 'var(--border)';
                }}
                {...props}
            />
        )
    }
)
Input.displayName = "Input"

export { Input }
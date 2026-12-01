import React from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';

const Input = ({
    label,
    error,
    className,
    id,
    type = "text",
    ...props
}) => {
    return (
        <div className="w-full transition-colors duration-200">
            {label && (
                <label htmlFor={id} className="block mb-1 text-sm font-medium text-textPrimary">
                    {label}
                </label>
            )}
            <input
                id={id}
                type={type}
                className={clsx(
                "control-height w-full px-3 py-2 border rounded-md shadow-[var(--shadow-low)] placeholder:text-textMuted bg-card text-textPrimary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-[border-color,box-shadow,background-color] duration-150",
                    className,
                    error
                        ? "border-error focus:border-error"
                        : "border-border focus:border-primary"
                )}
                {...props}
            />
            {error && <p className="mt-1 text-sm text-error">{error}</p>}
        </div>
    );
};

Input.propTypes = {
    label: PropTypes.string,
    error: PropTypes.string,
    className: PropTypes.string,
    id: PropTypes.string,
    type: PropTypes.string,
};

export default Input;

import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            backgroundColor: 'var(--surface-color)',
            padding: 'var(--spacing-md) var(--spacing-xl)',
            borderTop: '1px solid var(--border-color)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.9rem',
            color: 'var(--text-secondary)'
        }}>
            <div className="copyright">
                © 2026 ProjectPlanner. All rights reserved.
            </div>

            <div className="nbk-data" style={{ display: 'flex', gap: 'var(--spacing-lg)', alignItems: 'center' }}>
                <strong>National Bank of Kazakhstan Rates:</strong>
                <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-primary)' }}>
                        <span className="material-icons" style={{ fontSize: '16px', color: 'var(--success-color)' }}>arrow_upward</span>
                        USD: 495.42 ₸
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-primary)' }}>
                        <span className="material-icons" style={{ fontSize: '16px', color: 'var(--danger-color)' }}>arrow_downward</span>
                        EUR: 532.10 ₸
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-primary)' }}>
                        <span className="material-icons" style={{ fontSize: '16px', color: 'var(--text-tertiary)' }}>remove</span>
                        RUB: 5.42 ₸
                    </span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

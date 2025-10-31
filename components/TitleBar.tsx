import React from 'react';

const WindowMinimizeIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
);

const WindowMaximizeIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="1" ry="1"></rect>
    </svg>
);

const WindowCloseIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);


const TitleBar: React.FC = () => {
    // Fix: Add handlers for window controls via Electron's context bridge.
    const handleMinimize = () => (window as any).electronAPI?.minimizeWindow();
    const handleMaximize = () => (window as any).electronAPI?.maximizeWindow();
    const handleClose = () => (window as any).electronAPI?.closeWindow();

    return (
        <header className="h-8 bg-surface text-text-secondary flex items-center justify-between select-none shrink-0" style={{ webkitAppRegion: 'drag' } as React.CSSProperties}>
            <div className="pl-4 text-xs font-semibold flex items-center gap-2">
                 <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                </svg>
                <span>Makhzani POS - Inventory Management</span>
            </div>
            <div className="flex items-center h-full" style={{ webkitAppRegion: 'no-drag' } as React.CSSProperties}>
                <button onClick={handleMinimize} className="h-full w-12 flex items-center justify-center hover:bg-white/5 transition-colors">
                    <WindowMinimizeIcon />
                </button>
                <button onClick={handleMaximize} className="h-full w-12 flex items-center justify-center hover:bg-white/5 transition-colors">
                    <WindowMaximizeIcon />
                </button>
                <button onClick={handleClose} className="h-full w-12 flex items-center justify-center hover:bg-danger transition-colors hover:text-white">
                    <WindowCloseIcon />
                </button>
            </div>
        </header>
    );
};

export default TitleBar;
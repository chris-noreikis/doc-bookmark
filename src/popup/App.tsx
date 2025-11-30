const Popup = () => {
    const openSidePanel = async () => {
        try {
            // This API opens the side panel for the current tab
            await chrome.runtime.sendMessage({ action: 'openSidePanel' });
            // Close the popup automatically after opening
            window.close();
        } catch (error) {
            console.error('Failed to open side panel:', error);
        }
    };

    return (
        <div
            style={{
                width: '300px',
                height: '200px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#f9f9f9',
                fontFamily: 'system-ui, sans-serif',
            }}
        >
            <button
                onClick={openSidePanel}
                style={{
                    padding: '16px 32px',
                    fontSize: '16px',
                    backgroundColor: '#4285f4',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#3367d6'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#4285f4'}
            >
                Open Side Panel
            </button>
        </div>
    );
};

export default Popup;
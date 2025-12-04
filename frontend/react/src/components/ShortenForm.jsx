import React, { useState } from 'react';

const ShortenForm = () => {
    const [url, setUrl] = useState('');
    const [customAlias, setCustomAlias] = useState('');
    const [shortenedUrl, setShortenedUrl] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await fetch('/api/shorten', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ url, customAlias }),
        });

        const data = await response.json();
        if (response.ok) {
            setShortenedUrl(data.shortenedUrl);
        } else {
            alert(data.message || 'Error shortening URL');
        }
    };

    return (
        <div>
            <h2>Shorten Your URL</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="url"
                    placeholder="Enter URL"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Custom Alias (optional)"
                    value={customAlias}
                    onChange={(e) => setCustomAlias(e.target.value)}
                />
                <button type="submit">Shorten</button>
            </form>
            {shortenedUrl && (
                <div>
                    <h3>Shortened URL:</h3>
                    <a href={shortenedUrl} target="_blank" rel="noopener noreferrer">
                        {shortenedUrl}
                    </a>
                </div>
            )}
        </div>
    );
};

export default ShortenForm;
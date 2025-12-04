import React, { useEffect, useState } from 'react';

const LinkList = () => {
    const [links, setLinks] = useState([]);

    useEffect(() => {
        fetch('/api/links')
            .then(response => response.json())
            .then(data => setLinks(data))
            .catch(error => console.error('Error fetching links:', error));
    }, []);

    return (
        <div>
            <h2>Shortened Links</h2>
            <ul>
                {links.map(link => (
                    <li key={link.id}>
                        <a href={link.shortUrl} target="_blank" rel="noopener noreferrer">
                            {link.shortUrl}
                        </a> - {link.originalUrl}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default LinkList;
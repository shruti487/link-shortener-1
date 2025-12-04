import React, { useEffect, useState } from 'react';

const Analytics = () => {
    const [analyticsData, setAnalyticsData] = useState([]);

    useEffect(() => {
        fetch('/api/analytics')
            .then(response => response.json())
            .then(data => setAnalyticsData(data))
            .catch(error => console.error('Error fetching analytics data:', error));
    }, []);

    return (
        <div>
            <h1>Link Analytics</h1>
            {analyticsData.length > 0 ? (
                <table>
                    <thead>
                        <tr>
                            <th>Short URL</th>
                            <th>Original URL</th>
                            <th>Clicks</th>
                            <th>Created At</th>
                        </tr>
                    </thead>
                    <tbody>
                        {analyticsData.map((link) => (
                            <tr key={link.shortUrl}>
                                <td>{link.shortUrl}</td>
                                <td>{link.originalUrl}</td>
                                <td>{link.clicks}</td>
                                <td>{new Date(link.createdAt).toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <p>No analytics data available.</p>
            )}
        </div>
    );
};

export default Analytics;
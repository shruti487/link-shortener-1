export class AnalyticsComponent {
  analyticsData: any[] = [];

  constructor() {
    this.fetchAnalytics();
  }

  fetchAnalytics() {
    // Fetch analytics data from the backend API
    // This is a placeholder for the actual API call
    this.analyticsData = [
      { url: 'http://example.com/abc', clicks: 100, createdAt: '2023-01-01' },
      { url: 'http://example.com/def', clicks: 50, createdAt: '2023-01-02' },
    ];
  }
}
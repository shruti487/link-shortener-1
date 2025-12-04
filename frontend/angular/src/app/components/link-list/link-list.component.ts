export class LinkListComponent {
  links: any[] = [];

  constructor() {
    this.fetchLinks();
  }

  fetchLinks() {
    // This method would typically make an HTTP request to fetch the list of shortened links
    // For now, we'll use a static array for demonstration purposes
    this.links = [
      { id: 1, originalUrl: 'https://example.com', shortUrl: 'https://short.ly/abc123', clicks: 10 },
      { id: 2, originalUrl: 'https://anotherexample.com', shortUrl: 'https://short.ly/def456', clicks: 5 },
    ];
  }
}
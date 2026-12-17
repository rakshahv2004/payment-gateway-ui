export class NetworkError extends Error {
  constructor() {
    super('Network unavailable');
    this.name = 'NetworkError';
  }
}

export const messages = {
  network: "We couldn't reach the payment server. Check your internet connection and try again.",
  timeout: 'The bank took too long to respond, so we cancelled the request. You can safely try again.',
  interrupted: 'The page was closed or refreshed before we received a result.',
  unexpected: 'Something went wrong on our side. Please try again.',
};

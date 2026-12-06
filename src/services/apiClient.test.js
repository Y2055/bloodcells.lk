import { apiPost } from './apiClient';

const mockResponse = (body, { status = 200, contentType = 'application/json' } = {}) => ({
  ok: status >= 200 && status < 300,
  status,
  headers: { get: jest.fn(() => contentType) },
  text: jest.fn().mockResolvedValue(typeof body === 'string' ? body : JSON.stringify(body)),
});

describe('apiClient response handling', () => {
  beforeEach(() => {
    localStorage.clear();
    global.fetch = jest.fn();
  });

  afterEach(() => {
    delete global.fetch;
  });

  it('returns parsed JSON from a successful API response', async () => {
    global.fetch.mockResolvedValue(mockResponse({ success: true }));

    await expect(apiPost('/auth/register/donor', {}, { auth: false })).resolves.toEqual({
      success: true,
    });
  });

  it('explains when an API request receives an HTML page', async () => {
    global.fetch.mockResolvedValue(
      mockResponse('<!DOCTYPE html><html></html>', {
        status: 404,
        contentType: 'text/html',
      })
    );

    await expect(apiPost('/auth/register/donor', {}, { auth: false })).rejects.toMatchObject({
      name: 'ApiError',
      status: 404,
      message: expect.stringContaining('HTML page'),
    });
  });

  it('keeps JSON error messages from the backend', async () => {
    global.fetch.mockResolvedValue(
      mockResponse({ success: false, message: 'Username already exists.' }, { status: 409 })
    );

    await expect(apiPost('/auth/register/donor', {}, { auth: false })).rejects.toMatchObject({
      name: 'ApiError',
      status: 409,
      message: 'Username already exists.',
    });
  });
});

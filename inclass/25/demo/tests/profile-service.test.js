import { afterEach, describe, expect, it, vi } from 'vitest';
import { http, HttpResponse } from 'msw';
import { fetchUserProfiles, mapRandomUser } from '../src/profile-service.js';
import { randomUserApiUrl, randomUserResponse, testUsers } from './mocks/random-user-fixtures.js';
import { server } from './mocks/server.js';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('profile service', () => {
  it('maps Random User API data into the user-card data shape', () => {
    // Arrange
    const randomUser = randomUserResponse.results[0];

    // Act
    const user = mapRandomUser(randomUser);

    // Assert
    expect(user).toEqual(testUsers[0]);
  });

  // Fill these in during class. Start with the smallest direct fetch stub,
  // then move to MSW so the service can call the real Random User URL while
  // the test still receives deterministic data.
  it('can replace fetch with a stub during a test', async () => {
    // Arrange
    vi.stubGlobal('fetch', vi.fn( async () => ({
      ok: true, // a response 200 - 299
      json: async () => ({ results: [randomUserResponse.results[0]] })
    })));// this code will be the code for fetch
    // Act
    const profiles = await fetchUserProfiles(1);
    // Assert
    expect(profiles).toEqual([testUsers[0]]);
    const requestUrl = fetch.mock.calls[0][0];
    expect(requestUrl.origin + requestUrl.pathname).toBe(randomUserApiUrl);
    expect(requestUrl.searchParams.get('results')).toBe('1');
    expect(requestUrl.searchParams.get('inc')).toBe('name,location,email,login,picture,nat');
  } // () => {}
    // vi.stubGlobal() will make a network request
  );
  // network request with msw(mock service worker)
  it('returns mapped profile data from a mocked Random User API response', async () => {
    // arrange will be handled by msw
    // act
    const profiles = await fetchUserProfiles();
    // assert
    expect(profiles).toEqual(testUsers);
  });

  it('throws when the mocked Random User API response is not ok', async () => {
    // arrange 
    server.use(
      http.get(randomUserApiUrl, () => new HttpResponse(null, { status: 503 }))
    )
    // act
    const action = () => fetchUserProfiles();
    // const action2 = fetchUserProfiles()
    // assert
    await expect(action).rejects.toThrow('Could not load random users.');
  });
});

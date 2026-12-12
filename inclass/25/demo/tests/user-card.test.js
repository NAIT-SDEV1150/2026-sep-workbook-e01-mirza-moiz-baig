import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/user-card.js';
import { testUsers } from './mocks/random-user-fixtures.js';

const testUser = testUsers[0];

function renderCard(user = testUser) {
  const card = document.createElement('user-card');
  card.user = user;
  document.body.append(card);
  return card;
}

afterEach(() => { // clean up
  document.body.innerHTML = '';
  vi.unstubAllGlobals();// fetch, document, 
});

describe('user-card', () => {
  it('registers the custom element', () => {
    // Arrange and Act
    const definition = customElements.get('user-card');

    // Assert
    expect(definition).toBeTypeOf('function');
  });

  // Fill these in during class. The component is complete; our job is to
  // prove its public behavior through DOM, property, method, attribute, and
  // event assertions.
  it('renders Shadow DOM content from the user property', () => {
    // Arrange and Act
    const card = renderCard();
    // Assert
    expect(card.shadowRoot.querySelector('h2').textContent).toBe('Clarence James');
    expect(card.shadowRoot.querySelector('.location').textContent).toBe('Sunshine Coast, Australia');
    expect(card.shadowRoot.querySelector('.about').textContent).toContain('AU contact');
  });

  it('renders a profile image with useful alt text', () => {
    // Arrange and act
    const card = renderCard();
    const image = card.shadowRoot.querySelector('img');
    // assert
    expect(image.getAttribute('src')).toBe('https://randomuser.me/api/portraits/men/75.jpg');
    expect(image.getAttribute('alt')).toBe('Profile photo for Clarence James');
  });

  it('updates the card when the user property changes', () => {
    // Arrange
    const card = renderCard();
    // Act
    card.user = testUsers[1];
    // assert
    expect(card.getAttribute('user-id')).toBe('aa3aca4b-d139-4ae7-bd65-1d601cdaf3f2');
    expect(card.shadowRoot.querySelector('h2').textContent).toBe('Brayden Silva');
    expect(card.shadowRoot.querySelector('.location').textContent).toBe('Saint Paul, United States');
  });

  it('updates followed state with follow() and unfollow()', () => {
    // arrange
    const card = renderCard();
    const button = card.shadowRoot.querySelector('button');
    // act
    card.follow();
    // assert
    expect(card.followed).toBe(true);
    expect(card.hasAttribute('followed')).toBe(true);// <user-card follow>
    expect(button.textContent).toBe('Following');
  });

  it('syncs observed attributes into component state', () => {
    // arrange
    const card = renderCard();
    const image = card.shadowRoot.querySelector('img');
    // act
    card.setAttribute('avatar', 'https://randomuser.me/api/portraits/men/32.jpg');
    card.setAttribute('followed', '');
    // assert
    expect(image.getAttribute('src')).toBe('https://randomuser.me/api/portraits/men/32.jpg');
    expect(card.followed).toBe(true);
    expect(card.shadowRoot.querySelector('button').textContent).toBe('Following');
  });

  it('dispatches a bubbling and composed follow-change event', () => {
    // arrange
    const card = renderCard();
    const listener = vi.fn(); // a recorder (it records every function call history)
    // vi.fn() stands for vitest mock function (remembers history of function calls)
    document.body.addEventListener('follow-change', listener);
    // Act
    card.shadowRoot.querySelector('button').click();
    // Assert
    expect(listener).toHaveBeenCalledTimes(1);
    const event = listener.mock.calls[0][0]; // mock.calls is an array [0] is the first function call [0] is the first argument of that call.
    // [function1[arguements1],function2[arguements2],function3[arguements3]]
    expect(event.detail).toEqual({
      id: '2788dcba-54f4-4bc6-9233-a5da11845daa',
      followed: true
    });
    expect(event.bubbles).toBe(true);
    expect(event.composed).toBe(true);
  });
});

import './user-card.js';
import { users } from './users.js';

const userList = document.querySelector('#user-list');
const followCount = document.querySelector('#follow-count');

function updateFollowCount() {
  const followedCards = userList.querySelectorAll('user-card[followed]');
  followCount.textContent = `Following ${followedCards.length} user${followedCards.length === 1 ? '':'s'}`;
}

function renderUser(user) {
  // Create a <user-card>
  const card = document.createElement('user-card');// <user-card> </user-card>
  // Set the user property with the user object
  card.user = user // using a setter to set the value of usercard.
  // Append the card to userList.
  userList.append(card);// connectedCallback fires over here
}

userList.addEventListener('follow-change', (event) => {
  console.log('follow-change', event.detail);
  updateFollowCount();
});

users.forEach(renderUser);
userList.querySelector('user-card')?.follow();
updateFollowCount();
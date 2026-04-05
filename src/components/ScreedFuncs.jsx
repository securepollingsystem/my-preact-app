import { useState, useEffect } from 'preact/hooks';
//export const [loadedScreed, setLoadedScreed] = useState(['default val']);
export const [privateKey, setPrivateKey] = useState('default val');
export const [registrationToken, setRegistrationToken] = useState(null);

export function changeScreed(newScreed) {
  setLoadedScreed(newScreed); // scheduled for next render
  localStorage.setItem("myScreed", JSON.stringify(newScreed)); // update local storage
}


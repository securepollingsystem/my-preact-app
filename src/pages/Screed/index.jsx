import '../../style.css';
import { useState, useEffect } from 'preact/hooks';
import { Modal } from "../../components/Modal.jsx";
//import { loadedScreed, privateKey, setPrivateKey, registrationToken, setRegistrationToken, changeScreed } from "../../components/ScreedFuncs.jsx";
import { genKey, registerPublicKey, getSignedScreedObject, getPublicKeyForDisplay } from 'sps-common';

//const [showModal, setShowModal] = useState(false);
//const [modalData, setModalData] = useState({title : "title", children : <div>slkdfjslkdfjsldkfj</div>});

function clearMyScreedModal() {
  var Buttons = () => (<div>
    <button id="confirmBtn" onClick={() => {
      changeScreed([]);
      setShowModal(false);
    } }>yes Clear My Screed</button>
    <button onClick={() => setShowModal(false)}>Cancel</button></div>);

  setModalData({title : "You are about to clear out your whole screed!",
  children : <div><br/><Buttons /></div>});
  setShowModal(true);
}

function deleteThisOpinionModal(opinion) {
  var Buttons = () => (<div>
    <button id="confirmBtn" onClick={() => {
      changeScreed(loadedScreed.filter(item => item !== opinion)); // remove this opinion
      setShowModal(false);
    } }>remove from my screed</button>
    <button onClick={() => setShowModal(false)}>Cancel</button></div>);

  setModalData({title : "Do you want to REMOVE this opinion from your screed?",
  children : <div><div>{opinion}</div><br/><Buttons /></div>});
  setShowModal(true);
}

function uploadScreed() {
  const signedObj = getSignedScreedObject(loadedScreed, privateKey);
  if (!signedObj) return;
  fetch(uploadServer+'/upload-screed', {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(signedObj)
  })
    .then(res => res.json())
    .then(data => {
      alert("Screed uploaded! Server response: " + JSON.stringify(data));
    })
    .catch(err => {
      alert("Failed to upload screed: " + err);
    });
}

function clearKey() {
  setPrivateKey("nothing found in local storage"); // sets the private key hex string in the state
  localStorage.setItem("myPrivateKeyHex", "nothing found in local storage"); // saves the private key
  setRegistrationToken(null); // clear registration token when clearing key
  console.log("privateKey cleared");
}

export function Screed() {

  return (
    <div>
      {/*My public key is {getPublicKeyForDisplay(privateKey)}*/}
      {privateKey == 'nothing found in local storage' ? (
        <div onClick={() => console.log("privateKey:",privateKey)} class="italic-info">
          You don't have an encryption key yet!
          <button onClick={() => genKey(setPrivateKey)} >Generate and save a new encryption key</button>
        </div>
      ) : (
        <div onClick={() => console.log("privateKey:",privateKey)} class="italic-info">
          {registrationToken && (
            <div style={{marginTop: '10px', color: 'green'}}>
              ✓ Your key is Registered, you can upload your screed
            </div>
          ) || (
            <div style={{marginTop: '10px', color: 'orange'}}>
              ⚠️ You need to register your public key before uploading your screed.
            </div>
          )}
        </div>
        )}
      <div style={{
        display: "flex"
          }}>
        <h1>My Screed:</h1>
        <button onClick={clearMyScreedModal}>Clear my screed!</button>
        <button onClick={uploadScreed}>Upload my screed</button>
        <button onClick={clearKey}>Clear my privateKey!</button>
        <button onClick={() => registerPublicKey(privateKey, setRegistrationToken)}>Register my public key</button>
      </div>
      {loadedScreed.map((item) => (
        <div
          onClick={() => deleteThisOpinionModal(item)}
          key={JSON.stringify(item)}
          class="opinion"
        >
          {" "}
          <div>{item}</div>
          <div style={{ fontWeight: "bold", minWidth: "3em" }}> {item.screed_count} </div>
        </div>
      ))}
    </div>
  );
}

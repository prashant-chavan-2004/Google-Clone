
import React, { useState, useEffect } from 'react';
import './index1.css';

const HomeScreen = ({ setSearch, openVoiceSearch }) => {
  const [input, setInput] = useState('');
  const [ipInfo, setIpInfo] = useState({
    ip: '',
    city: '',
    region: '',
    country: '',
    org: '',
    postal: '',
    timezone: ''
  });

  const [location, setLocation] = useState({
    latitude: null,
    longitude: null,
    accuracy: null,
  });

  useEffect(() => {
    
    fetch('U Are The Api Key For The IPinfo')
      .then((response) => response.json())
      .then((data) => {
        
        setIpInfo({
          ip: data.ip,
          city: data.city,
          region: data.region,
          country: data.country,
          org: data.org,
          postal: data.postal,
          timezone: data.timezone
        });
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
      });
  }, []);

  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.watchPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
          });
        },
        (error) => {
          console.error('Error getting location:', error);
        },
        { enableHighAccuracy: true, maximumAge: 10000, timeout: 5000 }
      );
    } else {
      console.error('Geolocation is not supported by this browser.');
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (/^[a-zA-Z0-9].*/.test(input)) {
      setSearch(input);
    }
  };

  const handleButton = () => {
    if (/^[a-zA-Z0-9].*/.test(input)) {
      setSearch(input);
    }
  };

  const clearInput = () => {
    setInput('');
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-12 d-flex flex-column align-items-center justify-content-center mt-5">
          <img
            src="https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png"
            alt="Google icon"
            className="mx-auto my-3"
          />
          <div className="formDiv col-md-5 mx-auto  my-5 d-flex align-items-center justify-content-between py-1">
            <i className="fa fa-search mx-1">  </i>
            <form style={{ width: '100%'  }} className="ml-2" onSubmit={handleSubmit}>
              <div className="form-group mt-0">
                <input
                  type="text"
                  className="form-control border-0"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  style={{
                    borderRadius: '20px',
                    border: '1px solid #ccc',
                    boxShadow:' 0 0 5px rgba(66, 133, 244, 0.5)',
                    outline: ' 0 none !important',
                  }}
                />
              </div>
            </form>
            {input ? (
              <i
                className="fa fa-times mx-1"
                style={{ cursor: 'pointer' }}
                onClick={clearInput}
              ></i>
            ) : null}
            <button type="button" onClick={() => openVoiceSearch()} className="btn mx-1">
              <i className="fa fa-microphone"></i>
            </button>
          </div>
          <div className="btns mx-auto text-center">
            <button type="button" className="btn btn-default mx-1" onClick={() => setSearch(input)}>
              Google Search
            </button>
            <button type="button" className="btn btn-default mx-1" onClick={handleButton}>
              I'm Feeling Lucky
            </button>
          </div>
        </div>
      </div>
      <div className="flex justify-between text-[13px]">
        <div className="flex p-4 text-center justify-start ">
          <div className="flex space-x-3">
            
            <br />
            <h4>Google Offered in ::</h4>
            <br />
            <br />
            <h5>
              <a href="https://www.google.com/?hl=hi" className="text-blur-700 hover:underline">
                हिन्दी
              </a>
            </h5>
            <h5>
              <a href="https://www.google.com/?hl=bn" className="text-blur-700 hover:underline">
                বাংলা
              </a>
            </h5>
            <h5>
              <a href="https://www.google.com/?hl=mr" className="text-blur-700 hover:underline">
                मराठी
              </a>
            </h5>
            <h5>
              <a href="https://www.google.com/?hl=kn" className="text-blur-700 hover:underline">
                ಕನ್ನಡ
              </a>
            </h5>
            <h5>
              <a href="https://www.google.com/?hl=ta" className="text-blur-700 hover:underline">
                தமிழ்
              </a>
            </h5>
            <h5>
              <a href="https://www.google.com/?hl=te" className="text-blur-700 hover:underline">
                తెలుగు
              </a>
            </h5>
            <h5>
              <a href="https://www.google.com/?hl=gu" className="text-blur-700 hover:underline">
                ગુજરાતી
              </a>
            </h5>
            <h5>
              <a href="https://www.google.com/?hl=en" className="text-blur-700 hover:underline">
                English
              </a>
            </h5>
            <h5>
              <a href="https://www.google.com/?hl=ml" className="text-blur-700 hover:underline">
                മലയാളം
              </a>
            </h5>
          </div>
        </div>
      </div>
      <div className="text-center">
        <br/><h3>You Info.......</h3><br/>
        <h6>Your Timezone  ::  {ipInfo.timezone}</h6>
        <h6>Your Country  ::  {ipInfo.country}</h6>
        <h6>Your Internet Provider  ::  {ipInfo.org}</h6>
        <h6>Your Region  ::  {ipInfo.region}</h6>
        <h6>Your City  ::  {ipInfo.city}</h6>
        <h6>Your IP Address  ::  {ipInfo.ip}</h6>
        <h6>Your Postal Code  ::  {ipInfo.postal}</h6>
        <br/>
        <h3>Live Location......</h3>
        <div className="location-info">
          <strong>Latitude: {location.latitude || 'Fetching...'}</strong> |
          <strong>Longitude: {location.longitude || 'Fetching...'}</strong> |
          <strong>Accuracy: {location.accuracy ? `${location.accuracy} meters` : 'Fetching...'}</strong>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;

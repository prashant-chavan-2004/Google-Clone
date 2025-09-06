import React, { useState } from "react";
import './App.css';
import Home from './Components/HomeScreen/index1';
import { Routes, Route, useNavigate , Navigate } from 'react-router-dom';
import SearchScreen from './Components/SearchScreen/index2';
import { searchData } from './api/googlesearch';  
import  VoiceSearch  from './Components/VoiceSearch/index5';
import { recognition } from './api/voiceRecognition';



const App = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [googleData, setGoogleData] = useState({});
  const [voiceSearch, setVoiceSearch] = useState(false);

  const setSearch = async (term) => {
    setSearchTerm(term);  
    const data  =  await searchData(term);
    setGoogleData(data);
    navigate("/Search"); 
  
  };
  const openVoiceSearch = ()=> {
     setVoiceSearch(true);
     recognition.start();
     recognition.onresult = (event) => {
       const {transcript} = event.results[0][0];
       if(transcript.trim() !== ""){
        setVoiceSearch(false);
        setSearch (transcript);
       }else{
        setVoiceSearch(false);
        alert("please try again voice search");
       } 
     };

  };
  
  const closeVoiceSearch = ()=> {
    setVoiceSearch(false);
    recognition.stop();
 };
  return (
    
    <div className="App">
      {
        voiceSearch?(<VoiceSearch closeVoiceSearch={closeVoiceSearch}/>):null
      }
      
      
      
      <Routes>
        <Route path="/" element={<Home setSearch={setSearch} openVoiceSearch={openVoiceSearch}/>} />
        
        {
          searchTerm !== "" ? (
            <Route
             path={"/Search"}
             element = {< SearchScreen setSearch={setSearch} searchTerm={searchTerm} googleData={googleData} openVoiceSearch={openVoiceSearch}/> }
            />
             
          ):null
        }
        <Route path="*" element={<Navigate to="/" />}/>
      </Routes>
    </div>
  );
};

export default App;

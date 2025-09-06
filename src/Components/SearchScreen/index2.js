import React,{useEffect} from 'react';
import {useNavigate} from 'react-router-dom';
import Header from './Header/index3';
import SearchData from './searchData/index4';
//import { Header } from 'C:/Google/my-app/src/Components/SearchScreen/Header/index3';



const SearchScreen = ({searchTerm , googleData , setSearch , openVoiceSearch}) => {

    const navigate = useNavigate();
   // console.log(googleData);
    useEffect(()=>{
       if(searchTerm === ''){
         navigate('/');
       }
    },[searchTerm , navigate]);

    return(
     <>
       <Header searchTerm = {searchTerm} setSearch={setSearch} openVoiceSearch={openVoiceSearch}/>
        <div className="container">
            <div className="row">
               <SearchData googleData={googleData}/>
            </div>
        </div>
     </>
    );
};

export default SearchScreen;
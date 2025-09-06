import React , {useState , useEffect}from "react";
import { Link } from "react-router-dom";

//import 'bootstrap/dist/css/bootstrap.min.css';


const SearchHeader = ({searchTerm , setSearch , openVoiceSearch}) =>{

useEffect(() => {
  setSearchText(searchTerm)
  } ,[searchTerm]);

  const handleSubmit = (e) =>{
    e.preventDefault();

    if(/^[a-zA-Z0-9].*/.test(searchText)){
      setSearch(searchText);
    }
  };
  const handleButton = () =>{
    
    if(/^[a-zA-Z0-9].*/.test(searchText)){
      setSearch(searchText);
    }
  };
  const clearInput = () =>{
    setSearchText('');
  };
  const [searchText , setSearchText]=useState('');
    return(
    
      <div className="col-md-12 py-4 d-flex align-items-center"style={{ marginLeft: '90px' }}>
        <Link to={'/'} className="ml-5">
          <img 
          src = "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png" 
            alt="Google logo" 
            height="55"/>
        </Link>
        <div className="col-md-4 d-flex align-items-center justify-content-between border ml-4"style={{ marginLeft: '38px' }}>
          <form style={{width:'77%'}} onSubmit={handleSubmit}>
            <input 
            type="text" 
            value={searchText} 
            onChange={(e) => setSearchText(e.target.value)}
            className="form-control border-0 mr-2" 
            style={{outline : "none" , boxShadow :"none"}}/>
          </form>
          {searchText ? (<i className="fa fa-times" style={{cursor: 'pointer'}} onClick={clearInput}></i>):null}
          <i className="fa fa-microphone" onClick={()=>openVoiceSearch()} style={{cursor: 'pointer'}}></i>
          <i className="fa fa-search" onClick={handleButton} style={{cursor: 'pointer'}}></i>
        </div>
        <ul className="nav ml-auto ">
            <li className="nav-item " style={{ marginLeft: '900px' }} >
              <a href="/" alt="apps" className="nav-link align-items-end" >
                <i className="fa fa-th " style={{color:'#000'}}></i>
              </a>
            </li>
          </ul>
      </div>
  );
};
export default SearchHeader;


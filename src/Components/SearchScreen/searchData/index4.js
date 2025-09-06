import React from 'react';
import Data from './Data';

const SearchData = ({googleData}) => {
    const searchInfo = googleData?.searchInformation || {};
    return(
      //  const searchInfo = googleData?.searchInformation || {};
        <div className="col-md-12 py-3 px-5 ml-1">
           <h6>They Are Relible Secure and Official Goverment Website's</h6>
           <h5 className=" text-dark">
           All {searchInfo.formattedTotalResults || 0} result(s) found in {searchInfo.formattedSearchTime || 0} second 
           </h5> <br/>
           

           {
            googleData?.items.map((data,id) =>(
                <Data data={data} key={id} />
            ))
           }
        </div>
    );
};
export default SearchData;

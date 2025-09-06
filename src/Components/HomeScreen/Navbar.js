import React from 'react';

const Navbar = () =>{
    return(
     

        <div className="col-md-12 ">
            <nav className="navbar-nav align-items-end">
               <ul className="nav align-items-end">
                     <li className="nav-item">
                        <a href="https://about.google/?utm_source=google-IN&utm_medium=referral&utm_campaign=hp-footer&fg=1" className='nav-link text-dark'><strong>About</strong></a>
                    </li>
                    <li className="nav-item">
                        <a href="https://store.google.com/?hl=en-IN&pli=18" className='nav-link text-dark'><strong>Store</strong></a>
                    </li>
                    <li className="nav-item">
                        <a href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox" className='nav-link text-dark'><strong>Gmail</strong></a>
                    </li>
                    <li className="nav-item">
                        <a href="https://www.google.com/imghp?hl=en&tab=ri&authuser=0&ogbl" className='nav-link text-dark'><strong>Images</strong></a>
                    </li>
                    <li className="nav-item">
                        <a href="https://www.google.com/search/howsearchworks/?fg=1" className='nav-link text-dark'><strong>How Search Work</strong></a>
                    </li>
                    <li className="nav-item">
                        <a href="/" className='nav-link text-dark'>
                          <i className="fa fa-th"></i>
                        </a>
                    </li>
                    <li className="nav-item">
                        <a href="u are the account hyperlink" className='nav-link text-dark'>
                          <i className="fa fa-user"></i>
                        </a>
                    </li>
                </ul>
            </nav>
        </div>
    
    );
};

export default Navbar; 
// import React from 'react'
// import NavbarComp from '../Components/NavbarComp'

// const App = () => {
//   return (
//     <div>
//       <NavbarComp/>
//     </div>
//   )
// }

// export default App
import React, { useContext } from 'react';
import NavbarComp from '../Components/NavbarComp';
import { ThemeContext } from '../Components/ThemeContext';
import './App.css';

const App = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={theme}>
      <NavbarComp />
    </div>
  );
};

export default App;

import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App';
import Header from './header'
import Profile from './profile'
import PStruc from './Pstruc'
const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <Header/>
    <Profile  />
    <PStruc />
   
    
  </StrictMode>
);

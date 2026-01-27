import React from 'react';
import Products from './Products.jsx';
import { Outlet } from 'react-router-dom';

const Service = () => {
  return (
    <div>
      <h1>Service</h1>
      <Outlet />
    </div>
  );
};

export default Service;


// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import { BrowserRouter } from 'react-router-dom';

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <BrowserRouter>
//     <App />
//     </BrowserRouter>
//   </StrictMode>,
// )
// import { createRoot } from 'react-dom/client';
// import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// import Home from './pages/Home';
// import Service from './pages/Service';
// import Contact from './pages/Contact';
// import About from './pages/About';

// const router = createBrowserRouter([
//   { path: '/', element: <Home /> },
//   { path: '/service', element: <Service /> },
//   { path: '/contact', element: <Contact /> },
//   { path: '/about', element: <About /> },
// ]);

// createRoot(document.getElementById('root')).render(
//   <RouterProvider router={router} />
// );

// import { createRoot } from 'react-dom/client';
// import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
// import Navbar from './components/Navbar.jsx';
// import Products from './pages/Products.jsx'
// import ProductDetails from './pages/ProductDetails.jsx'

// import Home from './pages/Home';
// import Service from './pages/Service';
// import Contact from './pages/Contact';
// import About from './pages/About';

// // ✅ Layout component
// const Layout = () => {
//   return (
//     <>
//       <Navbar />
//       <Outlet />
//     </>
//   );
// };

// const router = createBrowserRouter([
//   {
//     path: '/',
//     element: <Layout />,
//     children: [
//       { index: true, element: <Home /> },
//       { path: 'service', element: <Service /> },
//       { path: 'contact', element: <Contact /> },
//       { path: 'about', element: <About /> },
//     ],
//   },
// ]);

// createRoot(document.getElementById('root')).render(
//   <RouterProvider router={router} />
// );
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';

import Home from './pages/Home';
import Service from './pages/Service';
import Contact from './pages/Contact';
import About from './pages/About';
import Products from './pages/Products.jsx';
import ProductDetails from './pages/ProductDetails.jsx';

// ✅ Layout component
const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
};

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },

      {
        path: 'service',
        element: <Service />,
        children: [
          { index: true, element: <Products /> },            // /service
          { path: 'products/:id', element: <ProductDetails /> }, // /service/products/1
        ],
      },

      { path: 'contact', element: <Contact /> },
      { path: 'about', element: <About /> },
    ],
  },
]);


createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
);



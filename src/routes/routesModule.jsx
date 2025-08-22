import React from "react";
import { Route, Routes } from "react-router-dom";
import { Landing } from "../feature/landing/landing";
import { About } from "../feature/landing/pages/about/about";
import { RegisterProvider } from "../feature/landing/pages/registerProvider/RegisterProvider";
import { RegisterClient } from "../feature/landing/pages/registerClient/RegisterClient";
import { Login } from "../feature/auth/services/login";
import { Layout } from "../feature/layout/layout";
import { Home } from "../feature/layout/pages/home/home";
import { Catalog } from "../feature/layout/pages/catalog/catalog";
import { Products } from "../feature/layout/pages/products/products";
import { Category } from "../feature/layout/pages/category/category";
import { Services } from "../feature/layout/pages/services/services";
import { Clients } from "../feature/layout/pages/clients/clients";
import { Providers } from "../feature/layout/pages/provider/Providers";
import { Administreitor } from "../feature/layout/pages/administreitor/administreitor";
import { Roles } from "../feature/layout/pages/roles/roles";
import { ProtectedRoute } from "../feature/auth/ProtectedRoute";



const RoutesModule = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/registerProvider" element={<RegisterProvider />} />
        <Route path="/registerClient" element={<RegisterClient />} />
        <Route path="/login" element={<Login />} />


        <Route path="/app" element={<ProtectedRoute><Layout /> </ProtectedRoute>}>
          <Route path="home" element={<Home />} />
          <Route path="catalog" element = {<Catalog/>} />
          <Route path="products" element = {<Products/>} /> 
          <Route path="category" element = {<Category/>} />
          <Route path="services" element = {<Services/>} />
          <Route path="clients" element = {<Clients/>} />
          <Route path="providers" element = {<Providers/>} />
          <Route path="administreitor" element = {<Administreitor/>} />
          <Route path="roles" element = {<Roles/>} />
        </Route>
      </Routes>
    </>
  );
};

export default RoutesModule;


import React, { useEffect, useState } from 'react'
import { CatalogServices } from './services/catalog.services'

export const Catalog = () => {

  const [listCatalog, setListCatalog] = useState([])

  useEffect(() => {
    getData()
  }, [])


  const getData = async () => {
    const data = await CatalogServices.getAllDataCatalog();
    setListCatalog(data)
  }


  return (
    <>
    <img src="https://b2ctrendy.vtexassets.com/assets/vtex.file-manager-graphql/images/0ad203e4-ec4f-4b48-953d-da8e0181bf11___a67a436abd0c4c8f04f25de928ebb43e.jpg" class="img-fluid" alt="..."></img>
      <div className="row">
        <div className="col-12 d-flex justify-content-end aling-items-end">
          <button className='btn btn-primary'>Nuevo registro</button>
        </div>
        <div className="col-12">
          <table class="table">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Nombre</th>
                <th scope="col">Correo</th>
                <th scope="col">Empresa</th>
              </tr>
            </thead>
            <tbody>
              
              {listCatalog.map((element, index) => (
                <tr key={index}>
                  <th scope="row">{index+1}</th>
                  <td>{element.fullName}</td>
                  <td>{element.email}</td>
                  <td>{element.company.name}</td>
                </tr>
              ))}


            </tbody>
          </table>
        </div>
      </div>

    </>
  )
}

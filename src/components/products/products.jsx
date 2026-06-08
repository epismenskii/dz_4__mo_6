import React from 'react'
import { useProductsQuery } from '../../queries/queries'
import "./style.css"


const Products = () => {

    const { data, isLoading, isError } = useProductsQuery()

    if(isLoading)
      return (
    <div>
        <span>Loading...</span>
    </div>
    )

    if(isError)
      return (
    <div>
        <span>ERROR :(</span>
    </div>
    )


    return (
        <div className='container'>
            <ul className='products'>
                {data?.map(item => (
                    <li key={item.id} className='eachProduct'>
                        <p className='title'>{item.title}</p>
                        <p className='description'>{item.description}</p>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Products
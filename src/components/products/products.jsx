import React from 'react'
import { useProductsQuery, useDeleteProductMutation } from '../../queries/queries'
import "./style.css"


const Products = () => {

    const { data, isLoading, isError } = useProductsQuery()
    const { mutate, isPending } = useDeleteProductMutation()

    const onDelete = (id) => {
    mutate(id)
    }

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
                        <p className='price'>{item.price} сом</p>
                        <button className='deleteButton' onClick={() => onDelete(item.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Products
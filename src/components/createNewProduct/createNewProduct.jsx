import React, { useState } from 'react'
import { useCreateProductMutation } from '../../queries/queries'
import './style.css'

const CreateNewProduct = () => {

    const [title, setTtile] = useState('')
    const [description, setDescription] = useState('')

    const { mutate, isPending } = useCreateProductMutation()

    const onCreate = () => {
      if(!title || !description) return
        mutate({
            title,
            description
            
        }, {
          onSuccess: () => {
            setTtile(''),
            setDescription('')
          }
        })
    }

  return (
    <div className='inputContainer'>
        <input placeholder='Title' type="text" value={title} onChange={e => setTtile(e.target.value)}/>
        <input placeholder='Description' type="text" value={description} onChange={e => setDescription(e.target.value)}/>
        <button className='createBtn' onClick={onCreate} disabled={isPending}>Create product</button>
    </div>
  )
}

export default CreateNewProduct
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'

const BASE_URL = 'https://dummyjson.com'


const useProductsQuery = () => {
    return useQuery({
        queryKey: ["products"],
        queryFn: async () => {
            const { data } = await axios.get(`${BASE_URL}/products`) 
            return data.products
        }
    })
}

const useCreateProductMutation = () => {
    const queryClient = useQueryClient()
    return useMutation ({
        mutationFn: async (payload) => {
            const {data} = await axios.post(`${BASE_URL}/products/add`, payload) 
            return data
        },
        onSuccess: (newProduct) => {
            queryClient.setQueryData( ["products"], (oldProducts) => {
                return [newProduct, ...oldProducts]
            })
        },
        onError: () => {
            alert("Error")
        }
    })
}

export { useProductsQuery, useCreateProductMutation }
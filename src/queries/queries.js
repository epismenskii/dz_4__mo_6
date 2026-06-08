import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'

const BASE_URL = 'https://2ae61cde2e21f8bf.mokky.dev'


const useProductsQuery = () => {
    return useQuery({
        queryKey: ["products"],
        queryFn: async () => {
            const { data } = await axios.get(`${BASE_URL}/products`) 
            return data
        }
    })
}

const useCreateProductMutation = () => {
    const queryClient = useQueryClient()
    return useMutation ({
        mutationFn: async (payload) => {
            const {data} = await axios.post(`${BASE_URL}/products`, payload) 
            return data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["products"] })
        },
        onError: () => {
            alert("Error")
        }
    })
}

const useDeleteProductMutation = () => {
    const queryClient = useQueryClient()
    return useMutation ({
            mutationFn: async (id) => {
                await axios.delete(`${BASE_URL}/products/${id}`)
            },
            onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["products"] })
            },
            onError: () => {
                alert("Error")
            }
    })
}

export { useProductsQuery, useCreateProductMutation, useDeleteProductMutation }
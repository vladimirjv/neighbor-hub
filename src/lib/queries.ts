import {useQuery} from "@tanstack/react-query";
import {useSupabase} from "@/integrations/supabase/provider.tsx";

export const usePosts = () => {
    // const supabaseClientInstance = useStore(supabaseClient)
    const supabaseClient = useSupabase()

    /*if (!supabaseClientInstance) {
        throw new Error('Supabase client is not initialized')
    }*/
    const {
        data,
        isLoading,
        error,
        refetch,
    } = useQuery({
        queryKey: ['posts'],
        queryFn: async () => {
            if (!supabaseClient) throw new Error('Supabase client is not initialized')
            const { data, error } = await supabaseClient?.from('posts').select('*')
            if (error) throw new Error(error.message)
            return data
        },
        refetchOnWindowFocus: false,
    })

    return {
        posts: data,
        isLoading,
        error,
        refetch,
    }
}
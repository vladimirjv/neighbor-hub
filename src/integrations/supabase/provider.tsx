import {useSession} from '@clerk/tanstack-react-start'
// import {createContext, useContext, useEffect, useState} from 'react'
import {type SupabaseClient, createClient } from '@supabase/supabase-js'
import { createContext, useContext, useEffect, useState } from 'react'

const SupabaseContext = createContext<SupabaseClient | null>(null)
export const useSupabase = () => useContext(SupabaseContext)

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY
if (!PUBLISHABLE_KEY) {
    throw new Error('Add your Clerk Publishable Key to the .env.local file')
}

export default function SupabaseProvider({children}: { children: React.ReactNode }) {
    const {session} = useSession()
    const [supabaseClient, setSupabaseClient] = useState<SupabaseClient | null>(null)

    useEffect(() => {
        if (session && !supabaseClient) {
            const client = createClient(
                import.meta.env.VITE_SUPABASE_URL,
                import.meta.env.VITE_SUPABASE_ANON_KEY,
                {
                    accessToken: async () => {
                        // console.log("Clerk session: ", session.getToken())
                        return await session.getToken() ?? null
                    },
                }
            )
            setSupabaseClient(client)
        }
    }, [session, supabaseClient])

    return (
        <SupabaseContext.Provider value={supabaseClient}>
            {children}
        </SupabaseContext.Provider>
    )
}
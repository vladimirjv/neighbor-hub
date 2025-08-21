import {createRootRouteWithContext, HeadContent, Scripts,} from '@tanstack/react-router'
import {TanStackRouterDevtools} from '@tanstack/react-router-devtools'

import Header from '../components/Header'
// import ClerkProvider from '../integrations/clerk/provider.tsx'
import TanStackQueryLayout from '../integrations/tanstack-query/layout.tsx'

import appCss from '../styles.css?url'

import SupabaseProvider from "@/integrations/supabase/provider.tsx";
import type {QueryClient} from '@tanstack/react-query'
import {ClerkProvider} from '@clerk/tanstack-react-start'

interface MyRouterContext {
	queryClient: QueryClient
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
	head: () => ({
		meta: [
			{
				charSet: 'utf-8',
			},
			{
				name: 'viewport',
				content: 'width=device-width, initial-scale=1',
			},
			{
				title: 'TanStack Start Starter',
			},
		],
		links: [
			{
				rel: 'stylesheet',
				href: appCss,
			},
		],
	}),

	shellComponent: RootDocument,
})

function RootDocument({children}: { children: React.ReactNode }) {
	return (
		<ClerkProvider>
			<html lang="en">
			<head>
				<HeadContent/>
			</head>
			<body>
			{/*<ClerkProvider>*/}
			<SupabaseProvider>
				<Header/>
				{children}
				<TanStackRouterDevtools/>
				<TanStackQueryLayout/>
			</SupabaseProvider>
			{/*</ClerkProvider>*/}
			<Scripts/>
			</body>
			</html>
		</ClerkProvider>
	)
}

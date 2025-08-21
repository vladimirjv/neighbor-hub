import { createFileRoute } from '@tanstack/react-router'
import {usePosts} from "@/lib/queries.ts";

export const Route = createFileRoute('/posts')({
  component: RouteComponent,
})

function RouteComponent() {
  // const {posts} = usePosts()
  // console.log("Post getted ", posts);
  return <div>Hello "posts"!</div>
}

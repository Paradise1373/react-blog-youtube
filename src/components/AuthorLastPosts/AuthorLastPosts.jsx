import { useQuery } from '@tanstack/react-query'

import { getAuthorLastPosts } from '../../apis/getAuthorLastPosts'

import PostCard from '../PostCard'
import PostCardSkeleton from '../PostCard/PostCardSkeleton'

const AuthorLastPosts = ({ userId }) => {
  const { data, isPending, error } = useQuery({
    queryKey: ['authorLastPosts', userId],
    queryFn: () => getAuthorLastPosts(userId),
  })

  return (
    <div className='flex flex-col gap-4 w-full'>
      {isPending ? (
        Array.from('123').map((i) => <PostCardSkeleton key={i} />)
      ) : (
        <>
          <p className='font-bold'>Latest Posts</p>
          {data?.data?.posts?.map((post) => (
            <PostCard key={post.id} postInfo={post} />
          ))}
        </>
      )}
    </div>
  )
}

export default AuthorLastPosts

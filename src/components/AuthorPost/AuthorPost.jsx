import { useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'

import { getAuthorPosts } from '../../apis/getAuthorPosts'

import PostCart from '../PostCard'
import PostCardSkeleton from '../PostCard/PostCardSkeleton'

const AuthorPost = () => {
  const { id } = useParams()
  const { data, isPending, error } = useQuery({
    queryKey: ['userPosts', id],
    queryFn: () => getAuthorPosts(id),
  })

  return (
    <div className='flex flex-wrap p-4 md:gap-4 gap-2 justify-start'>
      {isPending &&
        Array.from('abcdefghijklmno').map((i) => (
          <div className='flex md:w-2/12 w-5/12'>
            <PostCardSkeleton key={i} />
          </div>
        ))}
      {data?.data &&
        data?.data?.posts?.map((post) => (
          <div className='flex md:w-2/12 w-5/12'>
            <PostCart key={post.id} postInfo={post} />
          </div>
        ))}
    </div>
  )
}

export default AuthorPost

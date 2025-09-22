import { useQuery } from '@tanstack/react-query'

import { getPostComment } from '../../apis/getPostComment'

import CommentBox from '../CommentBox/CommentBox'
import CommentBoxSkeleton from '../CommentBox/CommentBoxSkeleton'

const PostComments = ({ postId }) => {
  const { data, isPending, error } = useQuery({
    queryKey: ['postSingleComment', postId],
    queryFn: () => getPostComment(postId),
  })
  console.log(`comment for post with ${postId} is`, data)

  return (
    <div className='flex flex-col gap-8 border border-slate-100 p-4 rounded-xl'>
      {isPending ? (
        Array.from('123').map((i) => <CommentBoxSkeleton key={i} />)
      ) : data?.data?.comments.length > 0 ? (
        data?.data?.comments?.map((comment) => (
          <CommentBox key={comment.id} commentInfo={comment} />
        ))
      ) : (
        <p className='font-bold capitalize'>no comment yet!</p>
      )}
    </div>
  )
}

export default PostComments

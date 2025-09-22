import { Link, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'

import { getPostById } from '../apis/getPostById'

import PostMetas from '../components/PostMetas'
import PostComments from '../components/PostComments'
import PostBodyAndTags from '../components/PostBodyAndTags'
import AuthorLastPosts from '../components/AuthorLastPosts'
import AuthorSeeMorePostsBox from '../components/AuthorSeeMorePostsBox'
import PostMetasSkeleton from '../components/PostMetas/PostMetasSkeleton'
import CommentBoxSkeleton from '../components/CommentBox/CommentBoxSkeleton'
import PostBodyAndTagsSkeleton from '../components/PostBodyAndTags/PostBodyAndTagsSkeleton'
import AuthorSeeMorePostsBoxSkeleton from '../components/AuthorSeeMorePostsBox/AuthorSeeMorePostsBoxSkeleton'

const Post = () => {
  const { id } = useParams()

  const { data, isPending, error } = useQuery({
    queryKey: ['singlePost', id],
    queryFn: () => getPostById(id),
  })

  return (
    <div className='flex flex-col'>
      <div className='flex flex-col gap-4 items-center justify-center h-32 bg-slate-800 text-slate-50'>
        <Link to='/' className='text-xs text-center'>
          &larr; Home Page
        </Link>
        <div className='text-center font-bold text-2xl'>
          {isPending ? (
            <p className='bg-slate-300 animate-pulse rounded-xl w-54 h-4'></p>
          ) : (
            data?.data?.title
          )}
        </div>
      </div>
      <div className='flex flex-wrap items-start justify-around p-4 md:gap-0 gap-8'>
        <div className='flex flex-col md:w-8/12 w-full p-4 rounded-xl shadow border border-slate-300 gap-4 text-justify'>
          {isPending ? (
            <PostBodyAndTagsSkeleton />
          ) : (
            <PostBodyAndTags postInfo={data?.data} />
          )}
          <div className='flex gap-4'>
            {isPending ? (
              <PostMetasSkeleton />
            ) : (
              <PostMetas
                metaInfo={{
                  views: data?.data?.views,
                  likes: data?.data?.reactions?.likes,
                  dislikes: data?.data?.reactions?.dislikes,
                }}
              />
            )}
          </div>
          {isPending ? <CommentBoxSkeleton /> : <PostComments postId={id} />}
        </div>
        <div className='flex flex-col gap-4 md:w-3/12 w-full'>
          {isPending ? (
            <AuthorSeeMorePostsBoxSkeleton />
          ) : (
            <AuthorSeeMorePostsBox userId={data?.data?.userId} />
          )}
          {!isPending && <AuthorLastPosts userId={data?.data?.userId} />}
        </div>
      </div>
    </div>
  )
}

export default Post

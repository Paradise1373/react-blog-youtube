import { Link } from 'react-router'
import { useQuery } from '@tanstack/react-query'

import { getAuthorDetails } from '../../apis/getAuthorDetails'
import ArrowRight from '../../assets/icons/arrow-right.svg'

import getRandomImage from '../../helpers/getRandomImage'
import AuthorSeeMorePostsBoxSkeleton from './AuthorSeeMorePostsBoxSkeleton'

const AuthorSeeMorePostsBox = ({ userId }) => {
  const { data, isPending, error } = useQuery({
    queryKey: ['authorSeeMoreBoxInfo', userId],
    queryFn: () => getAuthorDetails(userId),
  })
  return (
    <>
      {isPending ? (
        <AuthorSeeMorePostsBoxSkeleton />
      ) : (
        <div className='flex flex-col items-center justify-center gap-2 p-2 border border-slate-50 rounded-xl shadow'>
          <img
            src={getRandomImage()}
            className='w-32 border-slate-900 border-2 rounded-full'
            alt=''
          />
          <p className='flex gap-2'>
            <span>By</span>
            <span className='font-bold'>{data?.data?.username}</span>
          </p>
          <Link className='flex gap-2' to={`/author/${userId}`}>
            <span className='text-xs text-slate-950'>
              See more user's all posts
            </span>
            <img src={ArrowRight} className='w-4' alt='' />
          </Link>
        </div>
      )}
    </>
  )
}

export default AuthorSeeMorePostsBox

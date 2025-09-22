import { useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'

import { getAuthorDetails } from '../apis/getAuthorDetails'

import AuthorPost from '../components/AuthorPost'
import AuthorDetailBox from '../components/AuthorDetailBox'
import AuthorDetailBoxSkeleton from '../components/AuthorDetailBox/AuthorDetailBoxSkeleton'

const Author = () => {
  const { id } = useParams()
  const { data, isPending, error } = useQuery({
    queryKey: ['userDetails', id],
    queryFn: () => getAuthorDetails(id),
  })

  return (
    <div className='flex flex-col gap-4 p-4'>
      {isPending ? (
        <AuthorDetailBoxSkeleton />
      ) : (
        <AuthorDetailBox userInfo={data?.data} />
      )}
      <AuthorPost />
    </div>
  )
}

export default Author

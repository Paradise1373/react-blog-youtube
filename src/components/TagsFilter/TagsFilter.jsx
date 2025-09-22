import { useQuery } from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router'

import { getTags } from '../../apis/getTags'

import TagsFilterSkeleton from './TagsFilterSkeleton'

const TagsFilter = () => {
  const { tag } = useParams()
  const navigate = useNavigate()

  const { data, isPending, error } = useQuery({
    queryKey: ['tags'],
    queryFn: () => getTags(),
  })
  
  if (error) return <p>something goes wrong ,while getting tags!</p>

  return (
    <div className='w-full mb-6'>
      <div className='flex m-2 gap-2 overflow-x-scroll overflow-y-hidden pb-2'>
        {isPending &&
          Array.from('123456789').map((key) => (
            <TagsFilterSkeleton key={key} />
          ))}
        {data?.data?.map((filterTag) => (
          <button
            className={`whitespace-nowrap rounded border px-3 py-1 cursor-pointer ${
              tag === filterTag.slug
                ? 'text-white bg-blue-300 border-blue-600 hover:bg-blue-700'
                : 'text-gray-800 bg-gray-50 hover:bg-gray-100'
            }`}
            key={filterTag.slug}
            onClick={() => navigate(`/tag/${filterTag.slug}`)}
          >
            {filterTag.name}
          </button>
        ))}
      </div>
      {tag && (
        <div className='gap-2 flex flex-wrap ml-2 mt-3 items-center justify-between'>
          <span className='text-gray-700 text-sm'>
            Filtering by : <strong>{tag}</strong>
          </span>
          <button
            className='text-white bg-red-600 mr-2 rounded px-3 py-1 hover:bg-red-600'
            onClick={() => navigate('..')}
          >
            Remove Filter
          </button>
        </div>
      )}
    </div>
  )
}

export default TagsFilter

import LikeIcon from '../../assets/icons/like.svg'

import getRandomImage from '../../helpers/getRandomImage'

const CommentBox = ({ commentInfo }) => {
  return (
    <div className='flex items-start p-2 justify-between'>
      <div className='flex gap-4 items-start'>
        <img
          src={getRandomImage()}
          className='w-24 rounded-full border-2 border-slate-900'
          alt=''
        />
        <div className="flex flex-col gap-2">
          <p className='font-bold'>{commentInfo?.user?.username}</p>
          <p className='text-xs'>{commentInfo?.body}</p>
        </div>
      </div>
      <div className="flex gap-2">
        <img src={LikeIcon} className='w-4' alt="" />
        <span>{commentInfo?.likes}</span>
      </div>
    </div>
  )
}

export default CommentBox

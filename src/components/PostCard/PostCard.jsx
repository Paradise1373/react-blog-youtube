import { Link } from 'react-router'

import Like from '../../assets/icons/like.svg'
import Dislike from '../../assets/icons/dislike.svg'
import Views from '../../assets/icons/view.svg'
import ArrowRight from '../../assets/icons/arrow-right.svg'

const PostCard = ({ postInfo }) => {
  return (
    <div className='w-full flex flex-col justify-between shadow rounded-xl gap-4 pt-8 p-5 relative my-2 border border-slate-500'>
      <div className='flex items-center bg-slate-100 text-slate-50 text-sm absolute gap-4 rounded-xl p-2 top-[-10px] right-0'>
        <div className='flex items-center gap-0.5'>
          <img className='w-4' src={Like} alt='' />
          <span className='text-slate-950 text-xs'>
            {postInfo?.reactions?.likes}
          </span>
        </div>
        <div className='flex items-center gap-0.5'>
          <img className='w-4' src={Dislike} alt='' />
          <span className='text-slate-950 text-xs'>
            {postInfo?.reactions?.dislikes}
          </span>
        </div>
      </div>
      <p className='font-bold'>{postInfo?.title}</p>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-0.5'>
          <img src={Views} className='w-4' alt='' />
          <span className='text-slate-950 text-xs'>{postInfo.views}</span>
        </div>
        <Link to={`/post/${postInfo.id}`} className='flex items-center gap-0.5'>
          <span className='text-slate-950 text-xs'>Read</span>
          <img src={ArrowRight} className='w-4' alt="" />
        </Link>
      </div>
    </div>
  )
}

export default PostCard

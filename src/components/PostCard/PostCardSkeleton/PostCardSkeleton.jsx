const PostCardSkeleton = () => {
  return (
    <div className='w-full flex flex-col justify-between shadow rounded-xl gap-4 pt-8 p-5 relative my-2 border border-slate-500'>
      <div className='flex items-center bg-slate-200 text-slate-50 text-sm absolute gap-4 rounded-xl p-2 top-[-10px] right-0'>
        <div className='flex items-center gap-0.5'></div>
        <div className='flex items-center gap-0.5'></div>
      </div>
      <p className='w-full h-4 bg-slate-300 animate-pulse rounded-xl'></p>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-0.5 w-8 h-4 animate-pulse rounded-xl bg-slate-300'></div>
        <div className='flex items-center gap-0.5 w-8 h-4 animate-pulse rounded-xl bg-slate-300'></div>
      </div>
    </div>
  )
}

export default PostCardSkeleton

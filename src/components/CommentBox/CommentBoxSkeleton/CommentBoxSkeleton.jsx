const CommentBoxSkeleton = () => {
  return (
    <div className='flex items-start p-2 justify-between'>
      <div className='flex gap-4 items-start w-[80%]'>
        <div className='bg-slate-300 w-20 h-20 rounded-full animate-pulse'></div>
        <div className='flex flex-col gap-2 w-[80%]'>
          <div className='bg-slate-300 animate-pulse rounded-xl w-16 h-4'></div>
          <div className='bg-slate-300 animate-pulse rounded-xl w-full h-24'></div>
        </div>
      </div>
      <div className='flex gap-1'>
      <div className="bg-slate-300 animate-pulse rounded-xl w-8 h-4"></div>
      </div>
    </div>
  )
}

export default CommentBoxSkeleton

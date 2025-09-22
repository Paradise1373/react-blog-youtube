const AuthorSeeMorePostsBoxSkeleton = () => {
  return (
    <div className='flex flex-col items-center justify-center gap-2 p-2 border border-slate-50 rounded-xl shadow'>
      <div className='w-32 h-32 bg-slate-300 rounded-full animate-pulse'></div>
      <p className='flex gap-2'>
        <span className='w-12 h-2 rounded-xl animate-pulse bg-slate-300'></span>
      </p>
      <p className='flex gap-2'>
        <span className='w-24 h-2 rounded-xl animate-pulse bg-slate-300'></span>
      </p>
    </div>
  )
}

export default AuthorSeeMorePostsBoxSkeleton

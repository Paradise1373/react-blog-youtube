const AuthorDetailBoxSkeleton = () => {
  return (
    <div className='flex md:flex-row flex-col md:gap-2 gap-6 justify-between md:items-center items-start px-8 py-4 shadow rounded-xl border border-slate-100'>
      <div className='flex items-center gap-2'>
        <div className='bg-slate-300 animate-pulse rounded-full w-24 h-24'></div>
        <div className='flex flex-col gap-4'>
          <p className='bg-slate-300 animate-pulse rounded-xl w-32 h-2'></p>
          <p className='bg-slate-300 animate-pulse rounded-xl w-32 h-2'></p>
          <p className='bg-slate-300 animate-pulse rounded-xl w-32 h-2'></p>
        </div>
      </div>
      <div className='flex flex-col md:items-center items-start justify-center gap-4'>
        <p className='bg-slate-300 animate-pulse rounded-xl w-32 h-2'></p>
        <p className='bg-slate-300 animate-pulse rounded-xl w-32 h-2'></p>
        <p className='bg-slate-300 animate-pulse rounded-xl w-32 h-2'></p>
      </div>
      <div className='flex flex-col gap-4'>
        <p className='bg-slate-300 animate-pulse rounded-xl w-42 h-4'></p>
        <p className='bg-slate-300 animate-pulse rounded-xl w-42 h-4'></p>
      </div>
    </div>
  )
}

export default AuthorDetailBoxSkeleton

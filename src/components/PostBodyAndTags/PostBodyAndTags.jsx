const PostBodyAndTags = ({ postInfo }) => {
  return (
    <>
      <p>{postInfo?.body}</p>
      <p className='flex flex-wrap gap-2 border-slate-200 py-4 border-t-2'>
        <span>Tags :</span>
        {postInfo?.tags.map((tag) => (
          <span
            key={tag}
            className='border rounded-xl border-slate-200 px-2'
          >
            {tag}
          </span>
        ))}
      </p>
    </>
  )
}

export default PostBodyAndTags

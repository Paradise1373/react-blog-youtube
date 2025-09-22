import PhoneIcon from '../../assets/icons/phone.svg'
import EmailIcon from '../../assets/icons/email.svg'

import getRandomImage from '../../helpers/getRandomImage'

const AuthorDetailBox = ({ userInfo }) => {
  return (
    <div className='flex md:flex-row flex-col md:gap-2 gap-6 justify-between md:items-center items-start px-8 py-4 shadow rounded-xl border border-slate-100'>
      <div className='flex items-center gap-2'>
        <div>
          <img
            src={getRandomImage()}
            className='w-24 rounded-full border-2 border-slate-900'
            alt=''
          />
        </div>
        <div>
          <p className='font-bold'>
            <span>username : </span>
            <span>{userInfo?.username}</span>
          </p>
          <p className='font-bold'>
            <span>firstname : </span>
            <span>{userInfo?.firstName}</span>
          </p>
          <p className='font-bold'>
            <span>lastname : </span>
            <span>{userInfo?.lastName}</span>
          </p>
        </div>
      </div>
      <div className='flex flex-col md:items-center items-start justify-center'>
        <p>
          <span>{userInfo?.age} years old</span>
        </p>
        <p>
          <span>from {userInfo?.address?.country}</span>
        </p>
        <p>
          <span>
            {userInfo?.company?.title} in {''}
            <span>{userInfo?.company?.name}</span>
          </span>
        </p>
      </div>
      <div className='flex flex-col gap-2'>
        <div className='flex items-center gap-2'>
          <img src={EmailIcon} className='w-6' alt='' />
          <span>{userInfo?.email}</span>
        </div>
        <div className='flex items-center gap-2'>
          <img src={PhoneIcon} className='w-6' alt='' />
          <span>{userInfo?.phone}</span>
        </div>
      </div>
    </div>
  )
}

export default AuthorDetailBox

interface LoaderProps {
  message?: string
}

export function Loader({ message = 'Loading...' }: LoaderProps) {
  return (
    <div className='w-full min-h-screen flex items-center justify-center bg-[#F3F3F8]'>
      <div className='text-center'>
        <div className='relative mx-auto mb-4'>
          <div className='animate-spin rounded-full h-16 w-16 border-4 border-[#E7E7ED]'></div>
          <div className='animate-spin rounded-full h-16 w-16 border-4 border-t-[#7940F3] border-r-[#7940F3] border-b-transparent border-l-transparent absolute top-0 left-0'></div>
        </div>
        <p
          className='text-base font-medium '
          style={{
            color: '#5F6073',
            fontFamily: 'SF Compact Display',
          }}
        >
          {message}
        </p>
      </div>
    </div>
  )
}

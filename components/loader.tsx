interface LoaderProps {
  message?: string
  fullScreen?: boolean
}

export function Loader({ message = 'Loading...', fullScreen = true }: LoaderProps) {
  const containerClasses = fullScreen
    ? 'w-full min-h-screen flex items-center justify-center'
    : 'w-full flex items-center justify-center py-12'

  return (
    <div className={containerClasses} style={{ background: '#F3F3F8' }}>
      <div className='text-center'>
        <div className='relative mx-auto mb-4'>
          {/* Outer spinning ring */}
          <div className='animate-spin rounded-full h-16 w-16 border-4 border-[#E7E7ED]'></div>
          {/* Inner spinning ring */}
          <div className='animate-spin rounded-full h-16 w-16 border-4 border-t-[#7940F3] border-r-[#7940F3] border-b-transparent border-l-transparent absolute top-0 left-0'></div>
        </div>
        <p
          className='text-base font-medium'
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


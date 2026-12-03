import React from 'react'

const Footer = () => {
    return (
        <div className='w-full py-12 flex flex-col items-center justify-center gap-4'>
            <div className="w-12 h-[1px] bg-slate-200" />
            <p className='text-xs font-bold text-third uppercase tracking-[0.2em] text-center'>
                Muhammed Eraslan &copy; {new Date().getFullYear()}
            </p>
        </div>
    )
}

export default Footer

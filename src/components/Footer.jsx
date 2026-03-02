import React from 'react';

const Footer = () => {
    return (
        <div className='bg-gray-900 text-white py-8'>
            <div className='container mx-auto px-6'>
                <p className='text-center text-gray-400'>
                    &copy; {new Date().getFullYear()} Bhupendra Karki. All rights reserved.
                </p>
            </div>
        </div>
    )
}

export default Footer;
import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { FaEnvelope } from 'react-icons/fa';
import { FaPhone } from 'react-icons/fa';
import { FaGithub } from 'react-icons/fa6';
import { FaLinkedin } from 'react-icons/fa6';
import { FaInstagram } from 'react-icons/fa6';
import { FaFacebook} from 'react-icons/fa';

const Contact = () => {
    return (
        <motion.div
        initial = {{ opacity:0, y:50}}
        whileInView = {{opacity:1, y:0}}
        transition = {{duration:1, ease:'easeOut'}}
        viewport={{once:false, amount:0.2}}
        id='contact'
        className='py-20 bg-gray-900 text-white'
        >
            <div className='container mx-auto px-6'>
                <h2 className='text-3xl font-bold text-center mb-4'>
                    Get In 
                    <span className='text-purple'>Touch</span>
                </h2>
                <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>
                    Have a project in mind or want to collaborate?
                    Let's talk! 

                </p>
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto'>
                    {/* Contact form */}
                    <div>
                        <form className='space-y-6'>
                            <div>
                                <label htmlFor = "name" className='block text-gray-300 mb-2'>Your Name</label>
                                <input className='w-full bg-dark-300 border border-white-400 rounded-lg px-4 py-3
                                outline-none' type='text'/>
                            </div>

                             <div>
                                <label htmlFor = "email" className='block text-gray-300 mb-2'>Email Address</label>
                                <input className='w-full bg-dark-300 border border-white-400 rounded-lg px-4 py-3
                                outline-none' type='email'/>
                            </div>

                             <div>
                                <label htmlFor = "message" className='block text-gray-300 mb-2'>Your Message</label>
                                <textarea className='w-full bg-dark-300 border border-white-400 rounded-lg px-4 py-3
                                outline-none' rows='5'/>
                            </div>

                            <button type='submit' className='w-full px-6 py-3 bg-purple rounded-lg font-medium
                            hover:bg-gray-700 active:bg-gray-800 transition duration-300 cursor-pointer'>
                                Send

                            </button>

                        </form>
                    </div>
                    {/* Contact info */}
                    <div className='space-y-8'>
                        <div className='flex items-start'>
                            <div className='text-purple text-2xl mx-4'>
                                <FaMapMarkerAlt/>
                            </div>
                            <div>
                                <h3 className='text-lg font-semibold mb-2'>Location</h3>
                                <p className='text-gray-400'>Kathmandu, Shankmul</p>
                            </div>

                        </div>

                        <div className='flex items-start'>
                            <div className='text-purple text-2xl mx-4'>
                                <FaEnvelope/>
                            </div>
                            <div>
                                <h3 className='text-lg font-semibold mb-2'>Email</h3>
                                <p className='text-gray-400'>karkibhupendra65@gmail.com</p>
                            </div>

                        </div>

                        <div className='flex items-start'>
                            <div className='text-purple text-2xl mx-4'>
                                <FaPhone/>
                            </div>
                            <div>
                                <h3 className='text-lg font-semibold mb-2'>Phone</h3>
                                <p className='text-gray-400'>+977 9869870279</p>
                            </div>

                        </div>

                        <div className='pt-4'>
                            <h3 className='text-lg font-semibold mb-4'>Follow me</h3>
                            <div className='flex space-x-4'>
                                <a href ='https://github.com/bhupi-karki'
                                target='_blank'
                                rel='noopener noreferrer'
                                 className='w-12 h-12 rounded-full bg-dark-400 flex items-center 
                                text-white justify-center hover:bg-purple active:bg-purple-700
                                hover:scale-110 active:scale-95 focus:outline-none 
                                focus:ring-2 focus:ring-purple-500 transition duration-300'>
                                    <FaGithub/>
                                </a>

                                <a href ='https://www.linkedin.com/in/bhupendra-karki-4a1841325/'
                                target='_blank'
                                rel='noopener noreferrer'
                                 className='w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center
                                           hover:bg-blue-500 active:bg-blue-600
                                           hover:scale-110 active:scale-95
                                           focus:outline-none focus:ring-2 focus:ring-blue-400
                                           transform transition duration-200'>
                                    <FaLinkedin/>
                                </a>

                                <a href ='https://www.instagram.com/bhupionyx_07/'
                                target='_blank'
                                rel='noopener noreferrer'
                                 className='w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center
                                            hover:bg-pink-600 active:bg-pink-700
                                            hover:scale-110 active:scale-95
                                            focus:outline-none focus:ring-2 focus:ring-pink-500
                                            transform transition duration-200'>
                                    <FaInstagram/>
                                </a>

                                <a href ='https://www.facebook.com/bhupendra.karki.914720' 
                                target='_blank'
                                rel='noopener noreferrer'
                                 className='w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center
                                            hover:bg-blue-600 active:bg-blue-700
                                            hover:scale-110 active:scale-95
                                            focus:outline-none focus:ring-2 focus:ring-blue-500
                                            transform transition duration-200'>
                                    <FaFacebook/>
                                </a>




                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </motion.div>
    )
}

export default Contact;
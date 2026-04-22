"use client";
import { motion } from 'framer-motion'
import React from 'react'

const Welcome = () => {
  return (
        <div className="  w-full ">
          <div className="bg-white md:h-[60vh] h-[48vh] flex items-center justify-center md:rounded-tl-[300px] md:rounded-tr-[300px] rounded-tl-[120px] rounded-tr-[120px]">
            <motion.div className="text-center">
              <motion.p  initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.15 }}
                 viewport={{once:true}}
                  className="md:text-lg max-w-[450px]  tracking-[0.3em]">Welcome to</motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.3 }}
                viewport={{once:true}}
                className="md:text-8xl text-6xl  heading md:mt-8 mt-6 font-sans"
                >
                VIAJANTE
              </motion.h1>
            </motion.div>
          </div>
          </div>
  )
}

export default Welcome

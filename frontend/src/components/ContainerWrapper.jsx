import { motion } from 'motion/react'

export const ContainerWrapper = ({ children }) => {
    return <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="min-h-screen 2xl:max-w-[70%] max-w-[80%] m-auto 2xl:p-4 xl:p-2 font-main py-4 ">
        {children}
    </motion.div>
}

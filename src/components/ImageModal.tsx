import { motion, AnimatePresence } from 'framer-motion'

export default function ImageModal({ url, open, onClose }: { url?: string; open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="glass max-w-3xl w-full" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}>
            <div className="p-2 text-right">
              <button onClick={onClose} className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20">Close</button>
            </div>
            <div className="p-4 flex items-center justify-center">
              {url ? <img src={url} className="rounded-xl max-h-[70vh]" /> : <p>Generating image…</p>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

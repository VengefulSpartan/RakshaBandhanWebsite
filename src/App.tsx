/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PageId } from './types';
import { Page1Landing } from './components/Page1Landing';
import { Page2Rejection } from './components/Page2Rejection';
import { Page3GiftsHub } from './components/Page3GiftsHub';
import { Page4Gift1Intro } from './components/Page4Gift1Intro';
import { Page5BestSisterAward } from './components/Page5BestSisterAward';
import { Page6Memories } from './components/Page6Memories';
import { Page7YouAreMy } from './components/Page7YouAreMy';
import { Page8FinalLetter } from './components/Page8FinalLetter';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('page1_landing');
  const [soundEnabled] = useState(true);
  const [sisterName] = useState('Nanii');
  const [recipientTitle] = useState('Nanii♥️');
  const [openedGifts, setOpenedGifts] = useState({
    gift1: false,
    gift2: false,
    gift3: false,
  });

  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
  };

  const handleOpenGift1 = () => {
    setOpenedGifts((prev) => ({ ...prev, gift1: true }));
    navigateTo('page4_gift1_intro');
  };

  const handleOpenGift2 = () => {
    setOpenedGifts((prev) => ({ ...prev, gift2: true }));
    navigateTo('page6_memories');
  };

  const handleOpenGift3 = () => {
    setOpenedGifts((prev) => ({ ...prev, gift3: true }));
    navigateTo('page7_you_are_my');
  };

  const handleRestart = () => {
    setOpenedGifts({ gift1: false, gift2: false, gift3: false });
    navigateTo('page1_landing');
  };

  return (
    <div className="min-h-screen bg-cultural-gingham flex flex-col items-center justify-center p-2 sm:p-4 md:p-6 select-none">
      {/* Main Container Frame from Warm Organic Cultural Design */}
      <main id="main-container" className="w-full max-w-4xl bg-[#FFF9F0] rounded-3xl shadow-2xl relative overflow-hidden flex flex-col p-4 sm:p-8 border-4 border-white/90 my-2 sm:my-3">
        {/* Animated Page Content */}
        <div className="w-full min-h-[500px] sm:min-h-[540px] relative flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, scale: 0.98, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -8 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="w-full h-full flex flex-col justify-center"
            >
              {currentPage === 'page1_landing' && (
                <Page1Landing
                  onYes={() => navigateTo('page3_gifts_hub')}
                  onNo={() => navigateTo('page2_rejection')}
                  soundEnabled={soundEnabled}
                />
              )}

              {currentPage === 'page2_rejection' && (
                <Page2Rejection
                  onTryAgain={() => navigateTo('page1_landing')}
                  soundEnabled={soundEnabled}
                />
              )}

              {currentPage === 'page3_gifts_hub' && (
                <Page3GiftsHub
                  onOpenGift1={handleOpenGift1}
                  onOpenGift2={handleOpenGift2}
                  onOpenGift3={handleOpenGift3}
                  openedGifts={openedGifts}
                  soundEnabled={soundEnabled}
                />
              )}

              {currentPage === 'page4_gift1_intro' && (
                <Page4Gift1Intro
                  recipientTitle={recipientTitle}
                  onNext={() => navigateTo('page5_best_sister_award')}
                  soundEnabled={soundEnabled}
                />
              )}

              {currentPage === 'page5_best_sister_award' && (
                <Page5BestSisterAward
                  sisterName={sisterName}
                  onBackToHub={() => navigateTo('page3_gifts_hub')}
                  soundEnabled={soundEnabled}
                />
              )}

              {currentPage === 'page6_memories' && (
                <Page6Memories
                  onBackToHub={() => navigateTo('page3_gifts_hub')}
                  soundEnabled={soundEnabled}
                />
              )}

              {currentPage === 'page7_you_are_my' && (
                <Page7YouAreMy
                  onNext={() => navigateTo('page8_final_letter')}
                  soundEnabled={soundEnabled}
                />
              )}

              {currentPage === 'page8_final_letter' && (
                <Page8FinalLetter
                  sisterName={sisterName}
                  onRestart={handleRestart}
                  onBackToHub={() => navigateTo('page3_gifts_hub')}
                  soundEnabled={soundEnabled}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Footer Tagline */}
      <footer className="text-center text-xs font-mono uppercase tracking-widest text-white/90 pt-1 drop-shadow-xs">
        Raksha Bandhan Special • Sibling Bond &amp; Memories ✨
      </footer>
    </div>
  );
}

import React, { useEffect, useRef, useState, useCallback } from 'react'
import { headerData } from './Navigation/menuData'
import Logo from './Logo'
import HeaderLink from './Navigation/HeaderLink'
import MobileHeaderLink from './Navigation/MobileHeaderLink'
import { Icon } from '@iconify/react/dist/iconify.js'
import { useLocation, Link } from 'react-router-dom'
import { useTheme } from 'next-themes'
import { useDynamicContext } from "@dynamic-labs/sdk-react-core";
import { IoWallet } from "react-icons/io5";
import { FiBell, FiSettings } from "react-icons/fi";
import { MdOutlineLeaderboard } from "react-icons/md";
import { RiMoneyDollarCircleLine } from "react-icons/ri";

const Header: React.FC = () => {
  const location = useLocation()
  const pathUrl = location.pathname
  const { theme, setTheme } = useTheme()
  const { primaryWallet, setShowAuthFlow, handleLogOut } = useDynamicContext();

  const [navbarOpen, setNavbarOpen] = useState(false)
  const [sticky, setSticky] = useState(false)

  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const isWalletConnected = Boolean(primaryWallet);

  const handleConnectWallet = useCallback(() => {
    setShowAuthFlow(true);
  }, [setShowAuthFlow]);

  const handleDisconnectWallet = useCallback(async () => {
    if (typeof handleLogOut === "function") {
      await handleLogOut();
    }
  }, [handleLogOut]);

  const handleScroll = () => {
    setSticky(window.scrollY >= 80)
  }

  const handleClickOutside = (event: MouseEvent) => {
    if (
      mobileMenuRef.current &&
      !mobileMenuRef.current.contains(event.target as Node) &&
      navbarOpen
    ) {
      setNavbarOpen(false)
    }
  }

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [navbarOpen])

  useEffect(() => {
    if (navbarOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [navbarOpen])

  return (
    <header
      className={`fixed top-0 z-40 w-full pb-5 transition-all duration-300 ${sticky ? ' shadow-lg bg-background pt-5' : 'shadow-none pt-7'
        }`}>
      <div className='lg:py-0 py-2'>
        <div className='container px-4 flex items-center justify-between'>
          <Logo />
          <nav className='hidden lg:flex grow items-center gap-8 justify-center'>
            <Link 
              to="/" 
              className={`text-17 flex font-medium hover:text-primary ${pathUrl === '/' ? 'text-primary' : ''}`}
            >
              Home
            </Link>
            <Link 
              to="/swap" 
              className={`text-17 flex font-medium hover:text-primary ${pathUrl === '/swap' ? 'text-primary' : ''}`}
            >
              Swap
            </Link>
            <Link 
              to="/leaderboard" 
              className={`text-17 flex font-medium hover:text-primary ${pathUrl === '/leaderboard' ? 'text-primary' : ''}`}
            >
              Leaderboard
            </Link>
            <Link 
              to="/affiliate" 
              className={`text-17 flex font-medium hover:text-primary ${pathUrl === '/affiliate' ? 'text-primary' : ''}`}
            >
              Affiliate
            </Link>
            <Link 
              to="/profile" 
              className={`text-17 flex font-medium hover:text-primary ${pathUrl === '/profile' ? 'text-primary' : ''}`}
            >
              Profile
            </Link>
          </nav>
          <div className='sm:flex hidden gap-4 items-center'>
            <button
              onClick={isWalletConnected ? handleDisconnectWallet : handleConnectWallet}
              className='inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/80 border border-primary'
            >
              <IoWallet className="w-4 h-4" />
              <span>{isWalletConnected ? "Disconnect" : "Connect Wallet"}</span>
            </button>
          </div>
          <button
            onClick={() => setNavbarOpen(!navbarOpen)}
            className='block lg:hidden p-2 rounded-lg'
            aria-label='Toggle mobile menu'>
            <span className='block w-6 h-0.5 bg-white'></span>
            <span className='block w-6 h-0.5 bg-white mt-1.5'></span>
            <span className='block w-6 h-0.5 bg-white mt-1.5'></span>
          </button>
        </div>
        {navbarOpen && (
          <div className='fixed top-0 left-0 w-full h-full bg-black/50 z-40' />
        )}
        <div
          ref={mobileMenuRef}
          className={`lg:hidden fixed top-0 right-0 h-full w-full bg-background shadow-lg transform transition-transform duration-300 max-w-xs ${navbarOpen ? 'translate-x-0' : 'translate-x-full'
            } z-50`}>
          <div className='flex items-center justify-between p-4'>
            <h2 className='text-lg font-bold text-foreground dark:text-foreground'>
              <Logo />
            </h2>

            {/*  */}
            <button
              onClick={() => setNavbarOpen(false)}
              className="bg-[url('/images/closed.svg')] bg-no-repeat bg-contain w-5 h-5 absolute top-0 right-0 mr-8 mt-8 dark:invert"
              aria-label='Close menu Modal'></button>
          </div>
          <nav className='flex flex-col items-start p-4'>
            <Link 
              to="/" 
              className='w-full py-2 text-foreground hover:text-primary'
              onClick={() => setNavbarOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/swap" 
              className='w-full py-2 text-foreground hover:text-primary'
              onClick={() => setNavbarOpen(false)}
            >
              Swap
            </Link>
            <Link 
              to="/leaderboard" 
              className='w-full py-2 text-foreground hover:text-primary'
              onClick={() => setNavbarOpen(false)}
            >
              Leaderboard
            </Link>
            <Link 
              to="/affiliate" 
              className='w-full py-2 text-foreground hover:text-primary'
              onClick={() => setNavbarOpen(false)}
            >
              Affiliate
            </Link>
            <Link 
              to="/profile" 
              className='w-full py-2 text-foreground hover:text-primary'
              onClick={() => setNavbarOpen(false)}
            >
              Profile
            </Link>
            <div className='mt-4 flex flex-col gap-4 w-full'>
              <button
                onClick={() => {
                  isWalletConnected ? handleDisconnectWallet() : handleConnectWallet();
                  setNavbarOpen(false);
                }}
                className='bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/80 border border-primary flex items-center justify-center gap-2'
              >
                <IoWallet className="w-4 h-4" />
                <span>{isWalletConnected ? "Disconnect" : "Connect Wallet"}</span>
              </button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header

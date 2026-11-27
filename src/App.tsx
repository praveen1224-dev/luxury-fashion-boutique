import { FormEvent, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type Product = {
  id: number
  name: string
  price: number
  image: string
  altImage: string
}

const products: Product[] = [
  { id: 1, name: 'Sculpted Linen Shirt', price: 2499, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=85', altImage: 'https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&w=900&q=85' },
  { id: 2, name: 'Everyday Co-ord', price: 3499, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=85', altImage: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85' },
  { id: 3, name: 'Tailored Trousers', price: 2799, image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=900&q=85', altImage: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85' },
  { id: 4, name: 'Signature Midi Dress', price: 4299, image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85', altImage: 'https://images.unsplash.com/photo-1596783074918-c84cb06531ca?auto=format&fit=crop&w=900&q=85' },
  { id: 5, name: 'Soft Structure Blazer', price: 4999, image: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=900&q=85', altImage: 'https://images.unsplash.com/photo-1548624149-f6c5d0e046de?auto=format&fit=crop&w=900&q=85' },
  { id: 6, name: 'Classic Cotton Top', price: 1799, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85', altImage: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=85' },
  { id: 7, name: 'Modern Tote', price: 1499, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85', altImage: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=85' },
  { id: 8, name: 'Statement Set', price: 3799, image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85', altImage: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85' },
]

const categories = [
  { title: 'Clothing', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=88' },
  { title: 'Accessories', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=88' },
  { title: 'New Arrivals', image: 'https://images.unsplash.com/photo-1549062572-544a64fb0c56?auto=format&fit=crop&w=1200&q=88' },
]

const gallery = [
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85',
]

function Icon({ name, size = 20 }: { name: 'search' | 'user' | 'bag' | 'heart' | 'menu' | 'close' | 'arrow'; size?: number }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c.7-5 3.4-7 8-7s7.3 2 8 7" /></>,
    bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    menu: <><path d="M3 7h18M3 17h18" /></>,
    close: <><path d="m5 5 14 14M19 5 5 19" /></>,
    arrow: <><path d="M4 12h16M15 7l5 5-5 5" /></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [activeProduct, setActiveProduct] = useState<Product | null>(null)
  const [selectedSize, setSelectedSize] = useState('M')
  const [cart, setCart] = useState<Product[]>([])
  const [wishlisted, setWishlisted] = useState<number[]>([])
  const [subscribed, setSubscribed] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useLayoutEffect(() => {
    if (!rootRef.current) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      gsap.set(rootRef.current.querySelectorAll('[data-reveal], .motion-line > span'), {
        clearProps: 'all',
        opacity: 1,
        y: 0,
        clipPath: 'none',
      })
      return
    }

    const context = gsap.context(() => {
      ScrollTrigger.config({ ignoreMobileResize: true })

      gsap.timeline({
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
        .fromTo('.hero-image-wrap', { clipPath: 'inset(0 5% 0 5%)' }, { clipPath: 'inset(0 0% 0 0%)', ease: 'none' }, 0)
        .fromTo('.hero-image-wrap img', { scale: 1 }, { scale: 1.12, ease: 'none' }, 0)
        .to('.hero-copy', { y: -120, opacity: 0, ease: 'none' }, 0)
        .to('.hero-index', { y: -35, opacity: 0, ease: 'none' }, 0)

      gsap.utils.toArray<HTMLElement>('.motion-heading').forEach((heading) => {
        const lines = heading.querySelectorAll('.motion-line > span')
        gsap.fromTo(lines,
          { yPercent: 115 },
          {
            yPercent: 0,
            stagger: 0.12,
            ease: 'none',
            scrollTrigger: {
              trigger: heading,
              start: 'top 92%',
              end: 'bottom 58%',
              scrub: 1,
            },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('[data-reveal]:not(.reveal-image):not(.product-card):not(.campaign-copy):not(.story-copy)').forEach((element, index) => {
        gsap.fromTo(element,
          { y: 36 + (index % 3) * 8, opacity: 0.18 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: `top ${94 - (index % 3) * 3}%`,
              end: `top ${63 - (index % 2) * 4}%`,
              scrub: 1,
            },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('.editorial-grid .reveal-image').forEach((figure, index) => {
        const image = figure.querySelector('img')
        gsap.fromTo(figure,
          { clipPath: index === 1 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)' },
          {
            clipPath: 'inset(0% 0 0% 0)',
            ease: 'none',
            scrollTrigger: {
              trigger: figure,
              start: `top ${96 - index * 6}%`,
              end: `top ${54 - index * 3}%`,
              scrub: 1,
            },
          },
        )
        if (image) {
          gsap.fromTo(image, { yPercent: -5, scale: 1.08 }, {
            yPercent: 5,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: { trigger: figure, start: 'top bottom', end: 'bottom top', scrub: 1 },
          })
        }
      })

      gsap.utils.toArray<HTMLElement>('.category').forEach((category, index) => {
        const frame = category.querySelector(':scope > div')
        const image = category.querySelector('img')
        if (frame) {
          gsap.fromTo(frame,
            { clipPath: `inset(${index % 2 ? 100 : 0}% 0 ${index % 2 ? 0 : 100}% 0)` },
            {
              clipPath: 'inset(0% 0 0% 0)',
              ease: 'none',
              scrollTrigger: {
                trigger: category,
                start: `top ${96 - index * 5}%`,
                end: `top ${57 - index * 3}%`,
                scrub: 1,
              },
            },
          )
        }
        if (image) {
          gsap.fromTo(image, { yPercent: -4, scale: 1.07 }, {
            yPercent: 4,
            scale: 1.07,
            ease: 'none',
            scrollTrigger: { trigger: category, start: 'top bottom', end: 'bottom top', scrub: 1 },
          })
        }
      })

      gsap.utils.toArray<HTMLElement>('.product-card').forEach((card, index) => {
        const imageFrame = card.querySelector('.product-image')
        const primaryImage = card.querySelector('.product-image > img:first-child')
        gsap.fromTo(card,
          { y: 44 + (index % 4) * 9, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: `top ${96 - (index % 4) * 4}%`,
              end: `top ${68 - (index % 3) * 3}%`,
              scrub: 0.8,
            },
          },
        )
        if (imageFrame) {
          gsap.fromTo(imageFrame, { clipPath: 'inset(0 0 22% 0)' }, {
            clipPath: 'inset(0 0 0% 0)',
            ease: 'none',
            scrollTrigger: { trigger: card, start: 'top 94%', end: 'top 63%', scrub: 1 },
          })
        }
        if (primaryImage) {
          gsap.fromTo(primaryImage, { yPercent: -3, scale: 1.06 }, {
            yPercent: 3,
            scale: 1.06,
            ease: 'none',
            scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 1 },
          })
        }
      })

      gsap.fromTo('.story-image',
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          ease: 'none',
          scrollTrigger: { trigger: '.story', start: 'top 88%', end: 'top 35%', scrub: 1 },
        },
      )
      gsap.fromTo('.story-image img', { xPercent: -5, scale: 1.08 }, {
        xPercent: 5,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: { trigger: '.story', start: 'top bottom', end: 'bottom top', scrub: 1 },
      })
      gsap.fromTo('.story-copy .eyebrow, .story-copy > p, .story-copy .text-link',
        { y: 38, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          ease: 'none',
          scrollTrigger: { trigger: '.story-copy', start: 'top 82%', end: 'center 53%', scrub: 1 },
        },
      )
      gsap.fromTo('.story', { backgroundColor: '#e9e1d7' }, {
        backgroundColor: '#f5f1ea',
        ease: 'none',
        scrollTrigger: { trigger: '.story', start: 'top bottom', end: 'center center', scrub: 1 },
      })

      const media = gsap.matchMedia()
      media.add('(min-width: 901px)', () => {
        const campaignTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: '.campaign',
            start: 'top top',
            end: '+=120%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        })
        campaignTimeline
          .fromTo('.campaign-image', { scale: 1.02 }, { scale: 1.16, ease: 'none' }, 0)
          .fromTo('.campaign-copy h2', { y: 65 }, { y: -75, ease: 'none' }, 0)
          .fromTo('.campaign-copy .eyebrow', { opacity: 0.35, y: 25 }, { opacity: 1, y: 0, ease: 'none' }, 0)
          .fromTo('.campaign-copy > p:not(.eyebrow), .campaign-copy .light-link', { opacity: 0, y: 45 }, { opacity: 1, y: 0, stagger: 0.12, ease: 'none' }, 0.18)
      })
      media.add('(max-width: 900px)', () => {
        gsap.fromTo('.campaign-image', { scale: 1 }, {
          scale: 1.09,
          ease: 'none',
          scrollTrigger: { trigger: '.campaign', start: 'top bottom', end: 'bottom top', scrub: 1 },
        })
        gsap.fromTo('.campaign-copy', { y: 25 }, {
          y: -25,
          ease: 'none',
          scrollTrigger: { trigger: '.campaign', start: 'top 85%', end: 'bottom 20%', scrub: 1 },
        })
      })

      const refresh = () => ScrollTrigger.refresh()
      window.addEventListener('load', refresh, { once: true })
      requestAnimationFrame(refresh)
    }, rootRef)

    return () => context.revert()
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen || cartOpen || !!activeProduct ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen, cartOpen, activeProduct])

  const addToCart = (product: Product) => {
    setCart((items) => [...items, product])
    setActiveProduct(null)
    setCartOpen(true)
  }

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const submitNewsletter = (event: FormEvent) => {
    event.preventDefault()
    setSubscribed(true)
  }

  return (
    <div ref={rootRef} className="site-shell">
      <header className={`header ${scrolled || menuOpen ? 'header-solid' : ''}`}>
        <button className="wordmark" onClick={() => scrollTo('home')} aria-label="Maison Élan home">MAISON ÉLAN</button>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {['Home', 'New Arrivals', 'Collection', 'Shop', 'Our Story'].map((item) => (
            <button key={item} onClick={() => scrollTo(item === 'Home' ? 'home' : item.toLowerCase().replace(' ', '-'))}>{item}</button>
          ))}
        </nav>
        <div className="header-actions">
          <button className="desktop-icon" aria-label="Search"><Icon name="search" /></button>
          <button className="desktop-icon" aria-label="Account"><Icon name="user" /></button>
          <button className="bag-button" aria-label={`Shopping bag with ${cart.length} items`} onClick={() => setCartOpen(true)}>
            <Icon name="bag" /><span>{cart.length}</span>
          </button>
          <button className="menu-button" aria-label="Open menu" onClick={() => setMenuOpen(true)}><Icon name="menu" size={24} /></button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mobile-menu-top"><span>MAISON ÉLAN</span><button onClick={() => setMenuOpen(false)} aria-label="Close menu"><Icon name="close" /></button></div>
        <nav>{['Home', 'New Arrivals', 'Collection', 'Shop', 'Our Story'].map((item, index) => <button style={{ '--i': index } as React.CSSProperties} key={item} onClick={() => scrollTo(item === 'Home' ? 'home' : item.toLowerCase().replace(' ', '-'))}>{item}</button>)}</nav>
        <p>Elegance, in every detail.</p>
      </div>

      <main>
        <section id="home" className="hero">
          <div className="hero-copy">
            <p className="eyebrow hero-stagger">Pre-Fall 2025 · Collection No. 04</p>
            <h1><span>A quieter kind</span><span>of <em>luxury.</em></span></h1>
            <p className="hero-description hero-stagger">Considered silhouettes, honest materials and pieces designed to remain with you.</p>
            <button className="text-link hero-stagger" onClick={() => scrollTo('collection')}>Explore collection <Icon name="arrow" size={18} /></button>
          </div>
          <div className="hero-image-wrap"><img src="/images/maison-elan-campaign.png" alt="Model wearing an ivory Maison Élan gown in a stone interior" /></div>
          <div className="hero-index"><span>01</span><i /><span>04</span></div>
        </section>

        <div className="announcement">Complimentary shipping on orders above ₹2,999</div>

        <section className="manifesto section-pad" data-reveal>
          <p className="eyebrow">The Maison philosophy</p>
          <h2 className="motion-heading"><span className="motion-line"><span>Fashion is not about more.</span></span><span className="motion-line"><span>It is about choosing <em>better.</em></span></span></h2>
        </section>

        <section id="collection" className="new-edit section-pad">
          <div className="section-heading" data-reveal><p className="eyebrow">Collection No. 04</p><h2 className="motion-heading"><span className="motion-line"><span>The New Edit</span></span></h2><span>Designed in considered quantities</span></div>
          <div className="editorial-grid">
            <figure className="editorial-main reveal-image" data-reveal><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=88" alt="Woman in a minimal tailored look" /></figure>
            <div className="editorial-type" data-reveal><span>THE</span><strong>NEW</strong><span>FORM</span></div>
            <figure className="editorial-small reveal-image" data-reveal><img src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=88" alt="Editorial monochrome fashion portrait" /></figure>
            <div className="editorial-copy" data-reveal><p>Soft structure meets modern proportion. A study in ease, designed for how women live now.</p><button className="text-link" onClick={() => scrollTo('shop')}>View the edit <Icon name="arrow" size={18} /></button></div>
            <figure className="editorial-detail reveal-image" data-reveal><img src="https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=1000&q=88" alt="Close-up of neutral tailored fashion" /></figure>
          </div>
        </section>

        <section id="new-arrivals" className="categories section-pad">
          <div className="section-heading" data-reveal><p className="eyebrow">Find your edit</p><h2 className="motion-heading"><span className="motion-line"><span>Shop by Category</span></span></h2></div>
          <div className="category-grid">
            {categories.map((category, index) => <a href="#shop" className={`category category-${index + 1}`} data-reveal key={category.title}><div><img src={category.image} alt={`${category.title} collection`} /></div><span>{category.title}</span><Icon name="arrow" size={18} /></a>)}
          </div>
        </section>

        <section id="shop" className="products-section section-pad">
          <div className="product-heading" data-reveal><div><p className="eyebrow">Wardrobe foundations</p><h2 className="motion-heading"><span className="motion-line"><span>Considered <em>Essentials</em></span></span></h2></div><button className="text-link">Shop all pieces <Icon name="arrow" size={18} /></button></div>
          <div className="product-grid">
            {products.map((product, index) => (
              <article className="product-card" data-reveal style={{ '--delay': `${(index % 4) * 70}ms` } as React.CSSProperties} key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <img className="product-alt" src={product.altImage} alt="" />
                  <button className={`wishlist ${wishlisted.includes(product.id) ? 'active' : ''}`} onClick={() => setWishlisted((list) => list.includes(product.id) ? list.filter((id) => id !== product.id) : [...list, product.id])} aria-label="Add to wishlist"><Icon name="heart" /></button>
                  <button className="quick-add" onClick={() => setActiveProduct(product)}>Quick add</button>
                </div>
                <button className="product-info" onClick={() => setActiveProduct(product)}><span>{product.name}</span><strong>₹{product.price.toLocaleString('en-IN')}</strong></button>
              </article>
            ))}
          </div>
        </section>

        <section className="campaign">
          <div className="campaign-image" />
          <div className="campaign-copy" data-reveal><p className="eyebrow">Maison Élan campaign</p><h2 className="motion-heading"><span className="motion-line"><span>The art of</span></span><span className="motion-line"><span>dressing well</span></span></h2><p>Designed for the moments that become memories.</p><button className="light-link">Discover the story <Icon name="arrow" size={18} /></button></div>
        </section>

        <section id="our-story" className="story section-pad">
          <div className="story-image reveal-image" data-reveal><img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=88" alt="Maison Élan woman in natural light" /></div>
          <div className="story-copy" data-reveal><p className="eyebrow">Our philosophy</p><h2 className="motion-heading"><span className="motion-line"><span>Less, but</span></span><span className="motion-line"><span><em>better.</em></span></span></h2><p>At MAISON ÉLAN, we believe great style begins with intention. Every silhouette, texture and detail is chosen to create a wardrobe that feels effortless, personal and enduring.</p><button className="text-link">Discover our story <Icon name="arrow" size={18} /></button></div>
          <span className="story-number">É / 01</span>
        </section>

        <section className="social section-pad">
          <div className="section-heading" data-reveal><p className="eyebrow">@maisonelan</p><h2 className="motion-heading"><span className="motion-line"><span>The World of Élan</span></span></h2></div>
          <div className="social-grid">{gallery.map((image, index) => <a href="#" data-reveal key={image} aria-label={`View editorial post ${index + 1}`}><img src={image} alt="" /><span>View</span></a>)}</div>
        </section>

        <section className="newsletter section-pad" data-reveal>
          <p className="eyebrow">Private correspondence</p>
          <h2 className="motion-heading"><span className="motion-line"><span>A note from <em>ÉLAN.</em></span></span></h2>
          <p>New collections, private previews and considered notes from the Maison.</p>
          {subscribed ? <div className="success">Thank you. You’re now part of our world.</div> : <form onSubmit={submitNewsletter}><label className="sr-only" htmlFor="email">Email address</label><input id="email" type="email" required placeholder="Your email address" /><button type="submit">Subscribe <Icon name="arrow" size={18} /></button></form>}
        </section>
      </main>

      <footer>
        <div className="footer-brand"><div>MAISON ÉLAN</div><p>Elegance, in every detail.</p></div>
        <div className="footer-links"><div><strong>Shop</strong><a href="#new-arrivals">New Arrivals</a><a href="#collection">Collection</a><a href="#shop">Essentials</a></div><div><strong>Customer Care</strong><a href="#">Contact</a><a href="#">Shipping & Returns</a><a href="#">Care Guide</a></div></div>
        <div className="footer-bottom"><span>© 2025 MAISON ÉLAN</span><div><a href="#">Privacy Policy</a><a href="#">Terms</a></div><button onClick={() => scrollTo('home')}>Back to top ↑</button></div>
      </footer>

      <div className={`overlay ${cartOpen || !!activeProduct ? 'show' : ''}`} onClick={() => { setCartOpen(false); setActiveProduct(null) }} />
      <aside className={`cart-drawer ${cartOpen ? 'open' : ''}`} aria-label="Shopping bag">
        <div className="drawer-head"><h2>Your bag <span>({cart.length})</span></h2><button onClick={() => setCartOpen(false)} aria-label="Close bag"><Icon name="close" /></button></div>
        <div className="cart-items">{cart.length === 0 ? <div className="empty-cart"><Icon name="bag" size={32} /><p>Your bag is waiting.</p><span>Discover enduring pieces from the latest collection.</span><button onClick={() => { setCartOpen(false); scrollTo('shop') }}>Explore the edit</button></div> : cart.map((item, index) => <div className="cart-item" key={`${item.id}-${index}`}><img src={item.image} alt="" /><div><strong>{item.name}</strong><span>Size {selectedSize}</span><span>₹{item.price.toLocaleString('en-IN')}</span><button onClick={() => setCart((current) => current.filter((_, i) => i !== index))}>Remove</button></div></div>)}</div>
        {cart.length > 0 && <div className="cart-total"><div><span>Subtotal</span><strong>₹{cart.reduce((sum, item) => sum + item.price, 0).toLocaleString('en-IN')}</strong></div><p>Complimentary shipping above ₹2,999</p><button>Proceed to checkout</button></div>}
      </aside>

      {activeProduct && <div className="modal" role="dialog" aria-modal="true" aria-label={`Quick view ${activeProduct.name}`}>
        <button className="modal-close" onClick={() => setActiveProduct(null)} aria-label="Close quick view"><Icon name="close" /></button>
        <div className="modal-image"><img src={activeProduct.image} alt={activeProduct.name} /></div>
        <div className="modal-copy"><p className="eyebrow">The essentials edit</p><h2>{activeProduct.name}</h2><div className="modal-price">₹{activeProduct.price.toLocaleString('en-IN')}</div><p className="modal-description">An effortless essential, refined through proportion and crafted with a focus on feel, form and longevity.</p><div className="size-row"><span>Select size</span><button>Size guide</button></div><div className="sizes">{['XS', 'S', 'M', 'L', 'XL'].map((size) => <button className={selectedSize === size ? 'selected' : ''} onClick={() => setSelectedSize(size)} key={size}>{size}</button>)}</div><button className="add-button" onClick={() => addToCart(activeProduct)}>Add to bag — ₹{activeProduct.price.toLocaleString('en-IN')}</button><p className="delivery-note">Complimentary delivery & easy returns</p></div>
      </div>}
    </div>
  )
}

export default App

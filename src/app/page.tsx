import Hero from '@/components/Hero'
import Header from '@/components/Header'
import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <Hero />
      
      {/* Services Section */}
      <section id="features" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="neon-text text-4xl md:text-5xl font-bold mb-4">
              Everything You Need
            </h2>
            <p className="text-white/70 text-lg max-w-3xl mx-auto">
              One platform for all your digital needs - social, shopping, and connection
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="glass-effect rounded-2xl p-8 card-hover">
              <div className="w-16 h-16 bg-gradient-to-br from-neon-cyan to-neon-purple rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-2.857M7 20h2a3 3 0 003-3V9a7 7 0 00-7-7H4a7 7 0 00-7 7v4a3 3 0 003 3h1m-6 0v2a3 3 0 003 3h1m-6 0V9a7 7 0 017-7h4a7 7 0 017 7v4m0 0h18" />
                </svg>
              </div>
              <h3 className="neon-text text-2xl font-bold mb-4">Social Connect</h3>
              <p className="text-white/80 leading-relaxed">
                Connect with friends, family, and communities in our digital city. Share experiences and build meaningful relationships.
              </p>
            </div>
            
            <div className="glass-effect rounded-2xl p-8 card-hover">
              <div className="w-16 h-16 bg-gradient-to-br from-neon-purple to-neon-pink rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M8 11V7a4 4 0 00-8 0v4m16 0v4a4 4 0 01-8 0v-4m0 0v4a4 4 0 01-8 0v-4" />
                </svg>
              </div>
              <h3 className="neon-text text-2xl font-bold mb-4">Smart Shopping</h3>
              <p className="text-white/80 leading-relaxed">
                Discover products, compare prices, and shop with confidence. AI-powered recommendations tailored just for you.
              </p>
            </div>
            
            <div className="glass-effect rounded-2xl p-8 card-hover">
              <div className="w-16 h-16 bg-gradient-to-br from-neon-blue to-neon-green rounded-xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10 10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="neon-text text-2xl font-bold mb-4">Digital Wallet</h3>
              <p className="text-white/80 leading-relaxed">
                Secure payments, instant transfers, and complete financial control. Your money, your way, everywhere.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-black to-neon-cyan/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="neon-text text-4xl md:text-5xl font-bold mb-6">
            Ready to Join the Future?
          </h2>
          <p className="text-white/70 text-lg mb-8">
            Download Fretiko today and experience the next generation of social shopping
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">
              Download Now
            </button>
            <button className="px-8 py-4 rounded-full font-semibold text-white border-2 border-neon-cyan transition-all duration-300 hover:scale-105 hover:bg-neon-cyan hover:text-black">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-neon-cyan to-neon-purple rounded-lg"></div>
                <span className="neon-text text-xl font-bold">fretiko</span>
              </div>
              <p className="text-white/60 text-sm">
                Your super-app for social and shopping in the digital realm.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="text-white/60 hover:text-neon-cyan transition-colors">Features</Link></li>
                <li><Link href="#" className="text-white/60 hover:text-neon-cyan transition-colors">Download</Link></li>
                <li><Link href="#" className="text-white/60 hover:text-neon-cyan transition-colors">Pricing</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="text-white/60 hover:text-neon-cyan transition-colors">About</Link></li>
                <li><Link href="#" className="text-white/60 hover:text-neon-cyan transition-colors">Blog</Link></li>
                <li><Link href="#" className="text-white/60 hover:text-neon-cyan transition-colors">Careers</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Connect</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-neon-cyan/20 transition-colors">
                  <svg className="w-5 h-5 text-white/80" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-5.373-12-12-12v0zM12.016 0c-3.183 0-6.117 1.447-8.016 3.717V12c1.899 2.27 4.833 3.717 8.016 3.717 3.183 0 6.117-1.447 8.016-3.717V12c-1.899-2.27-4.833-3.717-8.016-3.717z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-neon-purple/20 transition-colors">
                  <svg className="w-5 h-5 text-white/80" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.748 12.5 12.5 0 014.907 2.865c1.657 0 3.271-.305 4.738-.857a10 10 0 01-2.825.748 12.5 12.5 0 01-4.907 2.865c1.657 0 3.271-.305 4.738-.857a10 10 0 01-2.825.748 12.5 12.5 0 014.907 2.865c1.657 0 3.271-.305 4.738-.857a10 10 0 01-2.825.748 12.5 12.5 0 01-4.907 2.865c1.657 0 3.271-.305 4.738-.857a10 10 0 01-2.825.748z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/10 text-center">
            <p className="text-white/60 text-sm">
              © 2024 fretiko. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}

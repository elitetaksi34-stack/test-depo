import React from 'react';

const DesktopLanding: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-pink-600">Beşiktaş Yemek</h1>
          <nav>
            <ul className="flex space-x-8">
              <li><a href="#menu" className="text-gray-700 hover:text-pink-600 font-medium">Menü</a></li>
              <li><a href="#about" className="text-gray-700 hover:text-pink-600 font-medium">Hakkımızda</a></li>
              <li><a href="#gallery" className="text-gray-700 hover:text-pink-600 font-medium">Galeri</a></li>
              <li><a href="#contact" className="text-gray-700 hover:text-pink-600 font-medium">İletişim</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section className="bg-gradient-to-r from-pink-600 to-pink-800 text-white py-24">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-5xl font-bold mb-6">Beşiktaş'ın En Lezzetli Yemekleri</h2>
            <p className="text-xl mb-10 max-w-3xl mx-auto">Ev yapımı lezzetler ve taze malzemelerle hazırlanan yemeklerimizle hizmetinizdeyiz. Geleneksel tatları modern bir konseptle buluşturuyoruz.</p>
            <div className="flex justify-center space-x-4">
              <button 
                onClick={() => window.location.href = '/'}
                className="bg-white text-pink-600 font-bold py-4 px-8 rounded-lg text-lg hover:bg-gray-100 transition shadow-lg"
              >
                Sipariş Vermek İçin Mobil Sürüme Geçin
              </button>
              <button 
                onClick={() => document.getElementById('menu').scrollIntoView({behavior: 'smooth'})}
                className="bg-transparent border-2 border-white text-white font-bold py-4 px-8 rounded-lg text-lg hover:bg-white hover:text-pink-600 transition"
              >
                Menümüzü İnceleyin
              </button>
            </div>
          </div>
        </section>

        <section id="about" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/2">
                <h3 className="text-4xl font-bold text-gray-900 mb-6">Beşiktaş Yemek Hakkında</h3>
                <p className="text-gray-700 text-lg mb-6">
                  2010 yılından beri Beşiktaş'ta hizmet veren lezzetli yemeklerimizle tanınmış bir restoranız. 
                  Taze malzemeler ve geleneksel tariflerle hazırladığımız yemeklerimizle misafirperverliğimizi sürdürüyoruz.
                </p>
                <p className="text-gray-700 text-lg mb-6">
                  Beşiktaş'ın kalbinde konumlanan restoranımızda, her damak tadına uygun yemekler sunuyoruz. 
                  Profesyonel mutfak ekibimizle her siparişi özenle hazırlıyoruz.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <span className="text-pink-600 mr-2">✓</span>
                    <span className="text-gray-700">Taze ve yerel malzemeler</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-pink-600 mr-2">✓</span>
                    <span className="text-gray-700">Profesyonel mutfak ekibi</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-pink-600 mr-2">✓</span>
                    <span className="text-gray-700">Hızlı ve güvenilir servis</span>
                  </li>
                </ul>
              </div>
              <div className="lg:w-1/2 flex justify-center">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-96" />
              </div>
            </div>
          </div>
        </section>

        <section id="menu" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            <h3 className="text-4xl font-bold text-center text-gray-900 mb-4">Menümüz</h3>
            <p className="text-center text-gray-700 text-lg mb-16 max-w-2xl mx-auto">Lezzetli yemeklerimizle damak zevkinize hitap ediyoruz. Geleneksel lezzetleri modern bir konseptle buluşturuyoruz.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              <div className="bg-white p-8 rounded-xl shadow-md text-center">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-56 mb-6" />
                <h4 className="text-2xl font-bold text-gray-900 mb-3">Beşiktaş Kebabı</h4>
                <p className="text-gray-700 mb-4">Özel baharatlarla hazırlanmış geleneksel kebap, ev yapımı yoğurt ve mezesiyle</p>
                <p className="text-xl font-bold text-pink-600">180 TL</p>
              </div>
              
              <div className="bg-white p-8 rounded-xl shadow-md text-center">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-56 mb-6" />
                <h4 className="text-2xl font-bold text-gray-900 mb-3">Deniz Mahsulleri Tabağı</h4>
                <p className="text-gray-700 mb-4">Taze balıklarla hazırlanan mevsimsel lezzetler, sebzelerle birlikte</p>
                <p className="text-xl font-bold text-pink-600">250 TL</p>
              </div>
              
              <div className="bg-white p-8 rounded-xl shadow-md text-center">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-56 mb-6" />
                <h4 className="text-2xl font-bold text-gray-900 mb-3">Tatlı Seçenekleri</h4>
                <p className="text-gray-700 mb-4">Ev yapımı tatlılar ve geleneksel tatlar, kahve ile birlikte</p>
                <p className="text-xl font-bold text-pink-600">85 TL</p>
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <h3 className="text-4xl font-bold text-center text-gray-900 mb-16">Galeri</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gray-200 border-2 border-dashed rounded-xl h-64" />
              <div className="bg-gray-200 border-2 border-dashed rounded-xl h-64" />
              <div className="bg-gray-200 border-2 border-dashed rounded-xl h-64" />
              <div className="bg-gray-200 border-2 border-dashed rounded-xl h-64" />
            </div>
          </div>
        </section>

        <section className="py-20 bg-pink-50">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h3 className="text-4xl font-bold text-gray-900 mb-6">Mobil Uygulamamızdan Sipariş Verin</h3>
            <p className="text-xl text-gray-700 mb-10 max-w-3xl mx-auto">
              Daha iyi bir kullanıcı deneyimi için mobil uygulamamızı kullanarak siparişlerinizi verebilirsiniz. 
              Hızlı teslimat ve özel kampanyalar için mobil sürümümüze geçin.
            </p>
            <div className="flex justify-center">
              <button 
                onClick={() => window.location.href = '/'}
                className="bg-pink-600 text-white font-bold py-4 px-10 rounded-lg text-lg hover:bg-pink-700 transition shadow-lg"
              >
                Mobil Sürüme Geç
              </button>
            </div>
          </div>
        </section>

        <section id="contact" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <h3 className="text-4xl font-bold text-center text-gray-900 mb-16">İletişim</h3>
            <div className="flex flex-col lg:flex-row gap-12">
              <div className="lg:w-1/2">
                <h4 className="text-2xl font-bold text-gray-900 mb-6">Beşiktaş Yemek</h4>
                <div className="space-y-4 mb-8">
                  <p className="text-gray-700 text-lg flex items-start">
                    <span className="font-bold mr-3">Adres:</span> 
                    Cumhuriyet Cd. No:123, 34349 Beşiktaş/İstanbul
                  </p>
                  <p className="text-gray-700 text-lg flex items-start">
                    <span className="font-bold mr-3">Telefon:</span> 
                    (0212) 123 45 67
                  </p>
                  <p className="text-gray-700 text-lg flex items-start">
                    <span className="font-bold mr-3">E-posta:</span> 
                    info@besiktasyemek.com
                  </p>
                  <p className="text-gray-700 text-lg flex items-start">
                    <span className="font-bold mr-3">Çalışma Saatleri:</span> 
                    Her gün 11:00 - 23:00
                  </p>
                </div>
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-64" />
              </div>
              <div className="lg:w-1/2">
                <form className="space-y-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Adınız</label>
                    <input 
                      type="text" 
                      className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                      placeholder="Adınızı girin"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">E-posta</label>
                    <input 
                      type="email" 
                      className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                      placeholder="E-posta adresinizi girin"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Mesajınız</label>
                    <textarea 
                      rows={5}
                      className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                      placeholder="Mesajınızı yazın"
                    ></textarea>
                  </div>
                  <button 
                    type="button"
                    className="w-full bg-pink-600 text-white font-bold py-4 px-8 rounded-lg text-lg hover:bg-pink-700 transition"
                  >
                    Mesaj Gönder
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-xl font-bold mb-4">Beşiktaş Yemek</h4>
              <p className="text-gray-400">
                Beşiktaş'ta lezzetli yemeklerle hizmetinizdeyiz. Geleneksel tatları modern bir konseptle buluşturuyoruz.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Hızlı Bağlantılar</h4>
              <ul className="space-y-2">
                <li><a href="#menu" className="text-gray-400 hover:text-white">Menü</a></li>
                <li><a href="#about" className="text-gray-400 hover:text-white">Hakkımızda</a></li>
                <li><a href="#gallery" className="text-gray-400 hover:text-white">Galeri</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-white">İletişim</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Çalışma Saatleri</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Pazartesi - Cuma: 11:00 - 23:00</li>
                <li>Cumartesi: 12:00 - 00:00</li>
                <li>Pazar: 12:00 - 22:00</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">İletişim</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Cumhuriyet Cd. No:123</li>
                <li>34349 Beşiktaş/İstanbul</li>
                <li>(0212) 123 45 67</li>
                <li>info@besiktasyemek.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-400">
            <p>© 2024 Beşiktaş Yemek - Tüm hakları saklıdır</p>
            <p className="mt-2">Bu site sadece 18 yaş ve üstü yetişkin kullanıcılara yönelik hizmet sunmaktadır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DesktopLanding;
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Heart, 
  Users, 
  Church, 
  MessageSquare, 
  Mail, 
  Phone, 
  MapPin, 
  ChevronRight,
  Quote
} from "lucide-react";
import { useState, FormEvent } from "react";

export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a backend
    alert("Благодарим ви! Ще се свържем с вас скоро.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2">
              <Church className="w-8 h-8 text-church-gold" />
              <span className="font-serif font-bold text-lg leading-tight hidden sm:block">
                Св. Иван Рилски <br />
                <span className="text-sm font-sans font-normal text-slate-500">Берген</span>
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium">
              <a href="#home" className="hover:text-church-gold transition-colors">Начало</a>
              <a href="#features" className="hover:text-church-gold transition-colors">За нас</a>
              <a href="#testimonials" className="hover:text-church-gold transition-colors">Отзиви</a>
              <a href="#contact" className="bg-church-blue text-white px-5 py-2.5 rounded-full hover:bg-church-blue/90 transition-all">
                Свържете се с нас
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <img 
              src="https://images.unsplash.com/photo-1548705085-101177834f47?q=80&w=2000&auto=format&fit=crop" 
              alt="Church Interior" 
              className="w-full h-full object-cover opacity-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white"></div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-slate-900 mb-6 tracking-tight">
                Ела у дома: <br />
                <span className="text-church-gold">Българската Църква в Берген</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-600 mb-10 max-w-3xl mx-auto font-serif italic">
                "Под Покрова на Вярата"
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="#contact" 
                  className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-church-blue text-white font-semibold text-lg hover:bg-church-blue/90 transition-all shadow-lg shadow-church-blue/20 group"
                >
                  Присъединете се към нас
                  <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a 
                  href="#features" 
                  className="inline-flex items-center justify-center px-8 py-4 rounded-full border-2 border-slate-200 text-slate-700 font-semibold text-lg hover:bg-slate-50 transition-all"
                >
                  Научете повече
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Защо да бъдете част от нашата общност?</h2>
              <div className="w-20 h-1 bg-church-gold mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Users className="w-10 h-10 text-church-gold" />,
                  title: "Духовно семейство",
                  description: "Ние сме повече от общност – ние сме семейство, което се подкрепя в радост и трудности далеч от родината."
                },
                {
                  icon: <Church className="w-10 h-10 text-church-gold" />,
                  title: "Православни традиции",
                  description: "Запазваме и предаваме нашите вековни традиции, литургии и празници на следващите поколения в Берген."
                },
                {
                  icon: <Heart className="w-10 h-10 text-church-gold" />,
                  title: "Културна връзка",
                  description: "Място, където българският език и дух са живи. Организираме събития, които ни свързват с корените ни."
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                >
                  <div className="mb-6">{feature.icon}</div>
                  <h3 className="text-xl font-serif font-bold mb-4">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Какво казват нашите прихожани</h2>
              <div className="w-20 h-1 bg-church-gold mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  text: "В тази църква намерих не само духовна утеха, но и истински приятели. Тук се чувствам като у дома си, въпреки че съм на хиляди километри от България.",
                  author: "Мария С.",
                  role: "Прихожанин от 5 години"
                },
                {
                  text: "За мен е изключително важно децата ми да растат с православната вяра и българските традиции. Общността Св. Иван Рилски ни дава точно това.",
                  author: "Георги П.",
                  role: "Млад родител"
                }
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="bg-slate-50 p-8 rounded-3xl relative"
                >
                  <Quote className="absolute top-6 right-8 w-12 h-12 text-slate-200" />
                  <p className="text-lg text-slate-700 italic mb-6 relative z-10">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-church-gold rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {testimonial.author[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{testimonial.author}</h4>
                      <p className="text-sm text-slate-500">{testimonial.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section id="contact" className="py-24 bg-church-blue text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-church-gold/10 rounded-full blur-3xl"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Свържете се с нас</h2>
                <p className="text-blue-100 text-lg mb-10 max-w-md">
                  Имате въпроси или искате да се присъедините към следващата ни служба? Пишете ни и ние ще ви отговорим възможно най-скоро.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                      <Mail className="w-6 h-6 text-church-gold" />
                    </div>
                    <div>
                      <p className="text-sm text-blue-200">Имейл</p>
                      <p className="font-medium">contact@bulgarian-church-bergen.no</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-church-gold" />
                    </div>
                    <div>
                      <p className="text-sm text-blue-200">Адрес</p>
                      <p className="font-medium">Bergen, Norway (Службите се провеждат в наети зали)</p>
                    </div>
                  </div>
                </div>
              </div>

              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-8 md:p-10 text-slate-900 shadow-2xl"
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-700">Вашето име</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-church-gold focus:border-transparent outline-none transition-all"
                      placeholder="Иван Иванов"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-700">Имейл адрес</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-church-gold focus:border-transparent outline-none transition-all"
                      placeholder="ivan@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-slate-700">Съобщение</label>
                    <textarea 
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-church-gold focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Как можем да ви помогнем?"
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-4 bg-church-gold text-white font-bold rounded-xl hover:bg-church-gold/90 transition-all shadow-lg shadow-church-gold/20"
                  >
                    Изпрати съобщение
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <Church className="w-6 h-6 text-church-gold" />
              <span className="font-serif font-bold text-lg">Св. Иван Рилски Берген</span>
            </div>
            <p className="text-slate-400 text-sm">
              © {new Date().getFullYear()} Българска православна църковна общност. Всички права запазени.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <MessageSquare className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Heart, Leaf, Truck, Phone, ChevronRight } from 'lucide-react';

export default function Home() {
  const [formData, setFormData] = useState({ name: '', phone: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      setSubmitted(true);
      setTimeout(() => {
        setFormData({ name: '', phone: '' });
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFFBF0] to-[#F5E6D3] text-gray-800">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-green-700" />
            <h1 className="text-3xl font-bold text-green-700">Alacena Mayor</h1>
          </div>
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full text-lg font-semibold transition duration-300 flex items-center gap-2">
            <Phone className="w-5 h-5" />
            Llamar ahora
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900 leading-tight">
          Lo mejor del campo, <br className="hidden md:block" />
          <span className="text-green-700">directo a la mesa de los abuelos</span>
        </h2>
        <p className="text-2xl md:text-3xl text-gray-700 mb-10 max-w-3xl mx-auto">
          Productos orgánicos 100% artesanales, sin complicaciones tecnológicas.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-full text-xl font-bold transition duration-300 transform hover:scale-105">
            Ver Planes
          </button>
          <button className="bg-green-700 hover:bg-green-800 text-white px-10 py-4 rounded-full text-xl font-bold transition duration-300 transform hover:scale-105">
            Conoce Más
          </button>
        </div>
      </header>

      {/* Hero Image Placeholder */}
      <div className="max-w-7xl mx-auto px-6 mb-20">
        <div className="w-full h-96 bg-gradient-to-br from-green-200 to-orange-100 rounded-2xl flex items-center justify-center border-4 border-green-700">
          <div className="text-center">
            <Leaf className="w-24 h-24 text-green-700 mx-auto mb-4" />
            <p className="text-xl text-green-700 font-semibold">Imagen: Productos Orgánicos Frescos</p>
          </div>
        </div>
      </div>

      {/* Problema / Solución Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-4xl font-bold text-center mb-16 text-gray-900">
            ¿Por qué Alacena Mayor?
          </h3>
          <div className="grid md:grid-cols-3 gap-12">
            {/* Tarjeta 1 */}
            <div className="text-center p-8 rounded-lg hover:shadow-lg transition duration-300">
              <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="w-10 h-10 text-orange-600" />
              </div>
              <h4 className="text-2xl font-bold mb-4 text-gray-900">Sin Apps Complicadas</h4>
              <p className="text-lg text-gray-700">
                Olvídate de descargar aplicaciones. Un simple WhatsApp o una llamada es todo lo que necesitas.
              </p>
            </div>

            {/* Tarjeta 2 */}
            <div className="text-center p-8 rounded-lg hover:shadow-lg transition duration-300">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Leaf className="w-10 h-10 text-green-700" />
              </div>
              <h4 className="text-2xl font-bold mb-4 text-gray-900">100% Orgánicos</h4>
              <p className="text-lg text-gray-700">
                Productos artesanales certificados, sin químicos ni conservantes artificiales. Salud de verdad.
              </p>
            </div>

            {/* Tarjeta 3 */}
            <div className="text-center p-8 rounded-lg hover:shadow-lg transition duration-300">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Truck className="w-10 h-10 text-blue-600" />
              </div>
              <h4 className="text-2xl font-bold mb-4 text-gray-900">Entrega a Domicilio</h4>
              <p className="text-lg text-gray-700">
                Te lo llevamos directo a casa. Sin aglomeraciones, sin filas. Comodidad total.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cómo Funciona */}
      <section className="py-20 bg-gradient-to-r from-green-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-4xl font-bold text-center mb-16 text-gray-900">
            3 Pasos Simples
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Paso 1 */}
            <div className="relative">
              <div className="bg-white p-8 rounded-lg shadow-md h-full">
                <div className="bg-orange-500 text-white w-16 h-16 rounded-full flex items-center justify-center mb-6 text-3xl font-bold mx-auto">
                  1
                </div>
                <h4 className="text-2xl font-bold text-center mb-4 text-gray-900">Elige tu Caja</h4>
                <p className="text-lg text-gray-700 text-center">
                  Selecciona el plan que mejor se adapte a ti. Desde básico hasta premium.
                </p>
              </div>
            </div>

            {/* Paso 2 */}
            <div className="relative">
              <div className="bg-white p-8 rounded-lg shadow-md h-full">
                <div className="bg-green-700 text-white w-16 h-16 rounded-full flex items-center justify-center mb-6 text-3xl font-bold mx-auto">
                  2
                </div>
                <h4 className="text-2xl font-bold text-center mb-4 text-gray-900">Te la Llevamos</h4>
                <p className="text-lg text-gray-700 text-center">
                  Cada mes recibirás tu caja sorpresa con productos frescos y saludables.
                </p>
              </div>
            </div>

            {/* Paso 3 */}
            <div className="relative">
              <div className="bg-white p-8 rounded-lg shadow-md h-full">
                <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center mb-6 text-3xl font-bold mx-auto">
                  3
                </div>
                <h4 className="text-2xl font-bold text-center mb-4 text-gray-900">Pagas al Recibir</h4>
                <p className="text-lg text-gray-700 text-center">
                  Sin riesgos. Pagas cuando recibas tu caja en tu hogar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Productos */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-4xl font-bold text-center mb-16 text-gray-900">
            Ejemplo de Productos
          </h3>
          <div className="grid md:grid-cols-3 gap-10">
            {/* Producto 1 */}
            <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-8 rounded-xl shadow-md hover:shadow-xl transition duration-300">
              <div className="w-full h-40 bg-amber-200 rounded-lg flex items-center justify-center mb-6 text-6xl">
                🍓
              </div>
              <h4 className="text-2xl font-bold mb-3 text-gray-900">Mermelada Artesanal</h4>
              <p className="text-lg text-gray-700 mb-4">
                Sin azúcar refinada. Hecha con frutas naturales de la región.
              </p>
              <p className="text-xl font-semibold text-orange-600">Incluida en cada caja</p>
            </div>

            {/* Producto 2 */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-xl shadow-md hover:shadow-xl transition duration-300">
              <div className="w-full h-40 bg-green-200 rounded-lg flex items-center justify-center mb-6 text-6xl">
                🫖
              </div>
              <h4 className="text-2xl font-bold mb-3 text-gray-900">Té Relajante</h4>
              <p className="text-lg text-gray-700 mb-4">
                Mezcla de hierbas medicinales para dormir mejor y reducir el estrés.
              </p>
              <p className="text-xl font-semibold text-green-700">Incluida en cada caja</p>
            </div>

            {/* Producto 3 */}
            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-8 rounded-xl shadow-md hover:shadow-xl transition duration-300">
              <div className="w-full h-40 bg-yellow-200 rounded-lg flex items-center justify-center mb-6 text-6xl">
                🥖
              </div>
              <h4 className="text-2xl font-bold mb-3 text-gray-900">Pan de Masa Madre</h4>
              <p className="text-lg text-gray-700 mb-4">
                Integral y sin gluten. Levadura natural para una digestión fácil.
              </p>
              <p className="text-xl font-semibold text-yellow-700">Incluida en cada caja</p>
            </div>
          </div>
        </div>
      </section>

      {/* Planes de Suscripción */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-4xl font-bold text-center mb-16 text-gray-900">
            Planes de Suscripción Mensual
          </h3>
          <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            {/* Plan Básico */}
            <div className="bg-white p-10 rounded-xl shadow-lg border-4 border-green-700">
              <h4 className="text-3xl font-bold mb-4 text-green-700">Plan Básico</h4>
              <p className="text-5xl font-bold mb-2 text-gray-900">$45.000</p>
              <p className="text-gray-600 mb-8">Por mes</p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 text-lg">
                  <ChevronRight className="w-6 h-6 text-green-700" />
                  <span>3 productos seleccionados</span>
                </li>
                <li className="flex items-center gap-3 text-lg">
                  <ChevronRight className="w-6 h-6 text-green-700" />
                  <span>100% orgánicos</span>
                </li>
                <li className="flex items-center gap-3 text-lg">
                  <ChevronRight className="w-6 h-6 text-green-700" />
                  <span>Entrega a domicilio</span>
                </li>
                <li className="flex items-center gap-3 text-lg">
                  <ChevronRight className="w-6 h-6 text-green-700" />
                  <span>Pago contra entrega</span>
                </li>
              </ul>
              <button className="w-full bg-green-700 hover:bg-green-800 text-white py-4 rounded-lg text-xl font-bold transition duration-300">
                Solicitar Información
              </button>
            </div>

            {/* Plan Premium */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-10 rounded-xl shadow-lg border-4 border-orange-500 relative">
              <div className="absolute top-0 right-0 bg-orange-500 text-white px-6 py-2 rounded-bl-lg text-sm font-bold">
                MÁS POPULAR
              </div>
              <h4 className="text-3xl font-bold mb-4 text-orange-600 mt-8">Plan Premium</h4>
              <p className="text-5xl font-bold mb-2 text-gray-900">$75.000</p>
              <p className="text-gray-600 mb-8">Por mes</p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 text-lg">
                  <ChevronRight className="w-6 h-6 text-orange-600" />
                  <span>6 productos premium</span>
                </li>
                <li className="flex items-center gap-3 text-lg">
                  <ChevronRight className="w-6 h-6 text-orange-600" />
                  <span>100% orgánicos y artesanales</span>
                </li>
                <li className="flex items-center gap-3 text-lg">
                  <ChevronRight className="w-6 h-6 text-orange-600" />
                  <span>Entrega con asesor</span>
                </li>
                <li className="flex items-center gap-3 text-lg">
                  <ChevronRight className="w-6 h-6 text-orange-600" />
                  <span>Consulta nutricional gratis</span>
                </li>
                <li className="flex items-center gap-3 text-lg">
                  <ChevronRight className="w-6 h-6 text-orange-600" />
                  <span>Pago contra entrega</span>
                </li>
              </ul>
              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-lg text-xl font-bold transition duration-300">
                Solicitar Información
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Formulario de Contacto */}
      <section className="py-20 bg-gradient-to-r from-green-700 to-green-800">
        <div className="max-w-2xl mx-auto px-6">
          <h3 className="text-4xl font-bold text-center mb-4 text-white">
            ¿Listo para Cambiar tu Salud?
          </h3>
          <p className="text-xl text-center text-green-100 mb-12">
            Un asesor se pondrá en contacto contigo en las próximas 24 horas.
          </p>

          {submitted ? (
            <div className="bg-white p-10 rounded-xl text-center shadow-xl">
              <Heart className="w-16 h-16 text-green-700 mx-auto mb-4" />
              <h4 className="text-2xl font-bold text-gray-900 mb-2">¡Gracias por confiar en nosotros!</h4>
              <p className="text-lg text-gray-700">
                Nos comunicaremos con {formData.name} al {formData.phone} muy pronto.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white p-10 rounded-xl shadow-xl space-y-6">
              <div>
                <label className="block text-lg font-semibold text-gray-900 mb-3">
                  Tu Nombre Completo
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Ej: Juan García"
                  className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-lg focus:border-green-700 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-lg font-semibold text-gray-900 mb-3">
                  Tu Teléfono
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Ej: +57 300 123 4567"
                  className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-lg focus:border-green-700 focus:outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-700 hover:bg-green-800 text-white py-4 rounded-lg text-xl font-bold transition duration-300 transform hover:scale-105"
              >
                Solicitar Mi Caja de Prueba
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-10 mb-10">
            <div>
              <h5 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Leaf className="w-6 h-6" />
                Alacena Mayor
              </h5>
              <p className="text-gray-400">
                Salud y tradición a la puerta de tus abuelos.
              </p>
            </div>

            <div>
              <h6 className="text-xl font-bold mb-4">Contacto</h6>
              <p className="text-gray-400 mb-2">📞 +57 300 123 4567</p>
              <p className="text-gray-400">📧 hola@alacenamayor.com</p>
            </div>

            <div>
              <h6 className="text-xl font-bold mb-4">Síguenos</h6>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-white">Facebook</a>
                <a href="#" className="text-gray-400 hover:text-white">Instagram</a>
                <a href="#" className="text-gray-400 hover:text-white">WhatsApp</a>
              </div>
            </div>
          </div>

          <hr className="border-gray-700 mb-6" />
          <p className="text-center text-gray-400">
            © 2024 Alacena Mayor. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}

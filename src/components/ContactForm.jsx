import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export const ContactForm = () => {
  const { t, lang } = useLanguage();

  const [formData, setFormData] = useState({
    linea: 'moldes',
    nombre: '',
    empresa: '',
    pais: '',
    telefono: '',
    email: '',
    descripcion: ''
  });

  const [hintMsg, setHintMsg] = useState('hint_moldes');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSelectChange = (e) => {
    const val = e.target.value;
    setFormData({ ...formData, [e.target.id]: val });
    setHintMsg(`hint_${val}`);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
    // Clear validation error when editing
    if (errors[e.target.id]) {
      setErrors({ ...errors, [e.target.id]: '' });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.nombre.trim()) newErrors.nombre = lang === 'en' ? 'Name is required' : 'El nombre es obligatorio';
    if (!formData.email.trim()) {
      newErrors.email = lang === 'en' ? 'Email is required' : 'El correo electrónico es obligatorio';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = lang === 'en' ? 'Invalid email address' : 'Correo electrónico no válido';
    }
    if (!formData.descripcion.trim()) newErrors.descripcion = lang === 'en' ? 'Project description is required' : 'La descripción del proyecto es obligatoria';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    setSuccessMsg('');
    setErrorMsg('');

    const lineLabels = {
      moldes: 'Diseño y fabricación de moldes',
      maquila: 'Maquila de productos plásticos',
      optiferros: 'Productos Optiferros (PVC y seguridad)'
    };
    const selectedLine = lineLabels[formData.linea] || formData.linea;

    try {
      const response = await fetch('https://formsubmit.co/ajax/comercial1@optimoldessas.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          'Línea de interés': selectedLine,
          'Nombre': formData.nombre,
          'Empresa': formData.empresa || 'No especificada',
          'País': formData.pais || 'No especificado',
          'Teléfono': formData.telefono || 'No especificado',
          email: formData.email,
          'Descripción del proyecto': formData.descripcion,
          _subject: `Nueva solicitud web Optimoldes — ${selectedLine} (${formData.nombre})`,
          _replyto: formData.email,
          _template: 'table',
          _captcha: 'false',
          _honey: ''
        })
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && (data.success === true || data.success === 'true')) {
        setSuccessMsg(t('sent'));
        setFormData({
          linea: 'moldes',
          nombre: '',
          empresa: '',
          pais: '',
          telefono: '',
          email: '',
          descripcion: ''
        });
        setHintMsg('hint_moldes');
        setTimeout(() => setSuccessMsg(''), 7000);
      } else if (data.message && /activat/i.test(data.message)) {
        setErrorMsg(
          lang === 'en'
            ? 'Form activation pending: please check comercial1@optimoldessas.com and click the activation link sent by FormSubmit, then submit again.'
            : 'Activación pendiente (solo la primera vez): revisa el correo comercial1@optimoldessas.com (y spam) y haz clic en el enlace "Activate Form" que acaba de llegar. Luego vuelve a enviar.'
        );
      } else {
        setErrorMsg(
          lang === 'en'
            ? 'We could not send your request right now. Please email comercial1@optimoldessas.com or contact us via WhatsApp.'
            : 'No pudimos enviar la solicitud en este momento. Por favor escríbenos a comercial1@optimoldessas.com o por WhatsApp.'
        );
      }
    } catch (err) {
      console.error('Form submission error:', err);
      setErrorMsg(
        lang === 'en'
          ? 'Connection error while sending the form. Please try again or email comercial1@optimoldessas.com.'
          : 'Error de conexión al enviar el formulario. Intenta de nuevo o escríbenos a comercial1@optimoldessas.com.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="py-24 bg-navy-900 text-white">
      <div className="max-w-[1180px] mx-auto px-6 reveal-el reveal-in">
        
        {/* Eyebrow */}
        <div className="font-mono text-xs tracking-widest uppercase text-cyan-soft flex items-center gap-2.5 mb-[18px] font-medium">
          <span className="w-[11px] h-3 bg-cyan-soft block [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]" />
          {t('eb8')}
        </div>

        {/* Title & Description */}
        <h2 className="text-[28px] md:text-[38px] font-extrabold text-white mb-3.5 tracking-tight">
          {t('h8')}
        </h2>
        <p className="text-[#B9CBE0] text-[17px] max-w-[62ch] leading-relaxed mb-11">
          {t('p8')}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_.85fr] gap-14 mt-11">
          
          {/* Form Side */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            
            {/* Line of Interest Selection */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="linea" className="text-xs font-semibold text-[#A8BDD6] uppercase tracking-wider">
                {t('l0')}
              </label>
              <select 
                id="linea" 
                value={formData.linea}
                onChange={handleSelectChange}
                className="w-full p-[13px] border border-white/18 rounded-lg bg-white/10 text-white font-sans text-[15px] focus:outline-none focus:ring-2 focus:ring-cyan focus:ring-offset-1 select-none cursor-pointer [&>option]:text-navy-900"
              >
                <option value="moldes">{t('o1')}</option>
                <option value="maquila">{t('o2')}</option>
                <option value="optiferros">{t('o3')}</option>
              </select>
            </div>

            {/* Dynamic Gold Hint Text */}
            <p className="text-[13px] text-gold font-mono min-h-5 leading-normal">
              {t(hintMsg)}
            </p>

            {/* Name / Company */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="nombre" className="text-xs font-semibold text-[#A8BDD6] uppercase tracking-wider">
                  {t('l1')}
                </label>
                <input 
                  type="text" 
                  id="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  className="w-full p-[13px] border border-white/18 rounded-lg bg-white/10 text-white font-sans text-[15px] focus:outline-none focus:ring-2 focus:ring-cyan"
                />
                {errors.nombre && <span className="text-xs text-red-400 mt-1 font-semibold">{errors.nombre}</span>}
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="empresa" className="text-xs font-semibold text-[#A8BDD6] uppercase tracking-wider">
                  {t('l2')}
                </label>
                <input 
                  type="text" 
                  id="empresa"
                  value={formData.empresa}
                  onChange={handleInputChange}
                  className="w-full p-[13px] border border-white/18 rounded-lg bg-white/10 text-white font-sans text-[15px] focus:outline-none focus:ring-2 focus:ring-cyan"
                />
              </div>
            </div>

            {/* Country / Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="pais" className="text-xs font-semibold text-[#A8BDD6] uppercase tracking-wider">
                  {t('l3')}
                </label>
                <input 
                  type="text" 
                  id="pais"
                  value={formData.pais}
                  onChange={handleInputChange}
                  className="w-full p-[13px] border border-white/18 rounded-lg bg-white/10 text-white font-sans text-[15px] focus:outline-none focus:ring-2 focus:ring-cyan"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="telefono" className="text-xs font-semibold text-[#A8BDD6] uppercase tracking-wider">
                  {t('l4')}
                </label>
                <input 
                  type="tel" 
                  id="telefono"
                  value={formData.telefono}
                  onChange={handleInputChange}
                  className="w-full p-[13px] border border-white/18 rounded-lg bg-white/10 text-white font-sans text-[15px] focus:outline-none focus:ring-2 focus:ring-cyan"
                />
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-xs font-semibold text-[#A8BDD6] uppercase tracking-wider">
                {t('l5')}
              </label>
              <input 
                type="email" 
                id="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full p-[13px] border border-white/18 rounded-lg bg-white/10 text-white font-sans text-[15px] focus:outline-none focus:ring-2 focus:ring-cyan"
              />
              {errors.email && <span className="text-xs text-red-400 mt-1 font-semibold">{errors.email}</span>}
            </div>

            {/* Description */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="descripcion" className="text-xs font-semibold text-[#A8BDD6] uppercase tracking-wider">
                {t('l6')}
              </label>
              <textarea 
                id="descripcion" 
                rows="5"
                value={formData.descripcion}
                onChange={handleInputChange}
                className="w-full p-[13px] border border-white/18 rounded-lg bg-white/10 text-white font-sans text-[15px] focus:outline-none focus:ring-2 focus:ring-cyan resize-none"
              />
              {errors.descripcion && <span className="text-xs text-red-400 mt-1 font-semibold">{errors.descripcion}</span>}
            </div>

            {/* Submit Button */}
            <div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-block text-center font-bold text-[15px] py-3.5 px-6 rounded-custom bg-gold text-navy-900 hover:bg-[#e0940f] transition-all duration-200 cursor-pointer border-none disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (lang === 'en' ? 'Sending...' : 'Enviando...') : t('l7')}
              </button>
            </div>

            {/* Success message display */}
            {successMsg && (
              <p className="mt-4 text-sm text-[#7BE0A0] font-semibold flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#7BE0A0] animate-ping" />
                {successMsg}
              </p>
            )}

            {/* Error or activation notice display */}
            {errorMsg && (
              <p className="mt-4 text-sm text-gold font-semibold leading-relaxed">
                {errorMsg}
              </p>
            )}

          </form>

          {/* Contact Details Side */}
          <div className="flex flex-col justify-start">
            <div className="border-b border-white/12 py-[18px]">
              <small className="block font-mono text-[10px] tracking-widest uppercase text-[#7F97B5] mb-1.5">
                {t('i1')}
              </small>
              <a href="https://wa.me/573016925140" className="text-white hover:text-cyan-soft no-underline font-semibold text-lg">
                +57 301 692 5140
              </a>
            </div>

            <div className="border-b border-white/12 py-[18px]">
              <small className="block font-mono text-[10px] tracking-widest uppercase text-[#7F97B5] mb-1.5">
                {t('i2')}
              </small>
              <a href="mailto:comercial1@optimoldessas.com" className="text-white hover:text-cyan-soft no-underline font-semibold text-lg break-all">
                comercial1@optimoldessas.com
              </a>
            </div>

            <div className="border-b border-white/12 py-[18px]">
              <small className="block font-mono text-[10px] tracking-widest uppercase text-[#7F97B5] mb-1.5">
                {t('i3')}
              </small>
              <span className="text-white font-semibold text-lg">
                Medellín, Antioquia, Colombia
              </span>
            </div>

            <div className="border-b border-white/12 py-[18px]">
              <small className="block font-mono text-[10px] tracking-widest uppercase text-[#7F97B5] mb-1.5">
                {t('i4')}
              </small>
              <span className="text-white font-semibold text-lg">
                {t('i4v')}
              </span>
            </div>

            <div className="py-[18px]">
              <small className="block font-mono text-[10px] tracking-widest uppercase text-[#7F97B5] mb-1.5">
                {t('i5')}
              </small>
              <a href="https://www.optiferros.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-cyan-soft no-underline font-semibold text-lg">
                www.optiferros.com
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

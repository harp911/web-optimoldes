import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

export const ProcessJourney = () => {
  const { t, lang } = useLanguage();
  const [cur, setCur] = useState(0);
  const [userTouched, setUserTouched] = useState(false);
  const autoPlayRef = useRef(null);
  const sectionRef = useRef(null);

  const steps = [
    { num: '01', titleKey: 'st1', descKey: 'sp1b', deliverKey: 'dd1' },
    { num: '02', titleKey: 'st2', descKey: 'sp2b', deliverKey: 'dd2' },
    { num: '03', titleKey: 'st3', descKey: 'sp3b', deliverKey: 'dd3' },
    { num: '04', titleKey: 'st4', descKey: 'sp4b', deliverKey: 'dd4' },
    { num: '05', titleKey: 'st5', descKey: 'sp5b', deliverKey: 'dd5' },
  ];

  // Helper to change step
  const goStep = (idx, isManual = false) => {
    const nextStep = (idx + 5) % 5;
    setCur(nextStep);
    if (isManual) {
      setUserTouched(true);
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
        autoPlayRef.current = null;
      }
    }
  };

  // Autoplay functionality using Intersection Observer
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || userTouched) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !userTouched) {
            if (!autoPlayRef.current) {
              autoPlayRef.current = setInterval(() => {
                setCur((prev) => (prev + 1) % 5);
              }, 6000);
            }
          } else {
            if (autoPlayRef.current) {
              clearInterval(autoPlayRef.current);
              autoPlayRef.current = null;
            }
          }
        });
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [userTouched]);

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      goStep(cur + 1, true);
    } else if (e.key === 'ArrowLeft') {
      goStep(cur - 1, true);
    }
  };

  const isEn = lang === 'en';

  return (
    <section 
      id="proceso" 
      ref={sectionRef}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="py-24 bg-navy-900 text-white outline-none focus:ring-2 focus:ring-cyan focus:ring-offset-4 focus:ring-offset-navy-900"
    >
      <div className="max-w-[1180px] mx-auto px-6 reveal-el reveal-in">
        {/* Eyebrow */}
        <div className="font-mono text-xs tracking-widest uppercase text-cyan flex items-center gap-2.5 mb-[18px] font-medium">
          <span className="w-[11px] h-3 bg-cyan block [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]" />
          {t('eb5')}
        </div>

        {/* Title */}
        <h2 className="text-[28px] md:text-[38px] font-extrabold text-white mb-3.5 tracking-tight">
          {t('h5')}
        </h2>
        <p className="text-[#B9CBE0] text-[17px] max-w-[62ch] leading-relaxed mb-11">
          {t('p5')}
        </p>

        {/* Steps Track / Rail */}
        <div className="relative grid grid-cols-5 gap-0 mb-11">
          {/* Progress track */}
          <div className="absolute left-0 right-0 top-[7px] h-[2px] bg-white/10 z-0">
            <div 
              className="h-full bg-cyan transition-all duration-500 ease-in-out" 
              style={{ width: `${10 + cur * 20}%` }}
            />
          </div>

          {steps.map((step, idx) => {
            const isActive = cur === idx;
            const isCompleted = idx < cur;

            return (
              <button
                key={idx}
                role="tab"
                aria-selected={isActive}
                onClick={() => goStep(idx, true)}
                className="relative bg-transparent border-0 text-left cursor-pointer p-0 pr-1.5 md:pr-4.5 z-10 focus:outline-none"
              >
                {/* Dot indicator */}
                <span className={`
                  block w-4 h-4 rounded-full transition-all duration-300 mb-4
                  ${isActive ? 'border-cyan bg-cyan ring-4 ring-cyan/20' : isCompleted ? 'border-cyan bg-cyan' : 'border-white/20 bg-navy-900'}
                `} />
                <em className={`block not-italic font-mono text-xs mb-1 transition-all duration-300 ${isActive ? 'text-cyan' : 'text-[#7F97B5]'}`}>
                  {step.num}
                </em>
                <b className={`hidden sm:block text-[15px] font-bold leading-snug transition-all duration-300 ${isActive ? 'text-white' : 'text-[#7F97B5] hover:text-white'}`}>
                  {t(step.titleKey)}
                </b>
              </button>
            );
          })}
        </div>

        {/* Process Body Scenario & Details */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-8 items-stretch mt-11">
          
          {/* Scenario Stage Screen */}
          <div className="bg-white/5 border border-white/10 rounded-custom p-[22px] flex items-center min-h-[340px] tech-dark">
            <svg className="tech" viewBox="0 0 640 380" role="img" aria-hidden="true">
              
              {/* Scene 01 - Diagnóstico */}
              <g className={`transition-opacity duration-[450ms] ${cur === 0 ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none hidden'}`}>
                <rect className="thin" x="60" y="50" width="380" height="280" rx="3"/>
                <line className="thin" x1="60" y1="86" x2="440" y2="86"/>
                <text x="72" y="76" className="lbl">{isEn ? 'REFERENCE PART · REV. A' : 'PIEZA DE REFERENCIA · REV. A'}</text>
                <path className="fillmet" d="M150 150 h150 v40 h40 v70 h-190 z"/>
                <path className="dash tech-flow-anim" d="M150 150 h190"/>
                <line className="thin" x1="150" y1="288" x2="340" y2="288"/>
                <line className="thin" x1="150" y1="282" x2="150" y2="294"/>
                <line className="thin" x1="340" y1="282" x2="340" y2="294"/>
                <text x="216" y="308" className="lbl">Ø ? mm</text>
                <circle className="acc" cx="430" cy="220" r="52"/>
                <line className="part" x1="468" y1="258" x2="516" y2="306"/>
                <circle className="hot" cx="430" cy="220" r="10"/>
                <text x="472" y="120" className="lbl">{isEn ? 'MATERIAL' : 'MATERIAL'}</text>
                <text x="472" y="142" className="lbl">{isEn ? 'VOLUME' : 'VOLUMEN'}</text>
                <text x="472" y="164" className="lbl">{isEn ? 'TOLERANCES' : 'TOLERANCIAS'}</text>
              </g>

              {/* Scene 02 - Diseño */}
              <g className={`transition-opacity duration-[450ms] ${cur === 1 ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none hidden'}`}>
                <rect className="thin" x="60" y="50" width="520" height="280" rx="3"/>
                <rect className="fillmet" x="110" y="90" width="180" height="200" rx="3"/>
                <rect className="fillmet" x="350" y="90" width="180" height="200" rx="3"/>
                <path className="hotf" d="M250 150 h40 v80 h-40 a12 12 0 0 1 0-80 z"/>
                <path className="accf" d="M350 150 h-36 a12 12 0 0 0 0 80 h36 z"/>
                <path className="dash tech-flow-anim" d="M132 116 h136 v34 h-136 v34 h136 v34 h-136"/>
                <line className="hot" x1="60" y1="190" x2="110" y2="190"/>
                <path className="hotf" d="M60 182 l-16 8 l16 8 z"/>
                <line className="thin" x1="290" y1="70" x2="350" y2="70"/>
                <text x="286" y="60" className="lbl">{isEn ? 'PARTING LINE' : 'LÍNEA DE PARTICIÓN'}</text>
                <text x="110" y="316" className="lbl">{isEn ? 'CAVITIES · RUNNER · COOLING' : 'CAVIDADES · COLADA · REFRIGERACIÓN'}</text>
              </g>

              {/* Scene 03 - Fabricación */}
              <g className={`transition-opacity duration-[450ms] ${cur === 2 ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none hidden'}`}>
                <rect className="fillmet" x="70" y="290" width="500" height="38" rx="4"/>
                <rect className="fillmet" x="86" y="60" width="42" height="230" rx="3"/>
                <rect className="fillmet" x="512" y="60" width="42" height="230" rx="3"/>
                <rect className="fillmet" x="86" y="60" width="468" height="40" rx="4"/>
                <g className="tech-drill-anim">
                  <rect className="accf" x="272" y="100" width="88" height="58" rx="4"/>
                  <rect className="fillmet" x="298" y="158" width="36" height="48" rx="3"/>
                  <path className="hotf" d="M306 206 h20 l-4 42 h-12 z"/>
                  <path className="hot" d="M310 248 h12 l-6 12 z"/>
                </g>
                <rect className="fillmet" x="220" y="258" width="200" height="32" rx="2"/>
                <path className="acc" d="M254 258 h44 v-12 h44 v12 h44"/>
                <path className="dash tech-flow-anim" d="M226 230 h64 v-16 h60 v16 h64"/>
                <text x="210" y="316" className="lbl">{isEn ? 'CNC MACHINING · MOLD PLATE' : 'MECANIZADO CNC · PLACA DE MOLDE'}</text>
              </g>

              {/* Scene 04 - Producción */}
              <g className={`transition-opacity duration-[450ms] ${cur === 3 ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none hidden'}`}>
                <rect className="fillmet" x="60" y="248" width="500" height="26" rx="3"/>
                <rect className="fillmet" x="90" y="140" width="20" height="108"/>
                <rect className="fillmet" x="196" y="140" width="20" height="108"/>
                <line className="part" x1="90" y1="160" x2="216" y2="160"/>
                <line className="part" x1="90" y1="230" x2="216" y2="230"/>
                <rect className="hotf" x="130" y="164" width="56" height="62"/>
                <line className="hot" x1="158" y1="164" x2="158" y2="226"/>
                <rect className="fillmet" x="240" y="176" width="150" height="38" rx="6"/>
                <path className="accf" d="M348 96 h64 l-16 80 h-32 z"/>
                <circle className="part" cx="418" cy="195" r="20"/>
                
                {/* banda transportadora con piezas */}
                <line className="thin" x1="60" y1="316" x2="580" y2="316"/>
                <g className="tech-run-belt-anim">
                  <rect className="hotf" x="80" y="288" width="26" height="26" rx="3"/>
                  <rect className="hotf" x="180" y="288" width="26" height="26" rx="3"/>
                  <rect className="hotf" x="280" y="288" width="26" height="26" rx="3"/>
                  <rect className="hotf" x="380" y="288" width="26" height="26" rx="3"/>
                  <rect className="hotf" x="480" y="288" width="26" height="26" rx="3"/>
                </g>
                <text x="440" y="264" className="lbl">{isEn ? 'IN-LINE QUALITY CONTROL' : 'CONTROL EN LÍNEA'}</text>
              </g>

              {/* Scene 05 - Entrega */}
              <g className={`transition-opacity duration-[450ms] ${cur === 4 ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none hidden'}`}>
                <path className="fillmet" d="M110 140 h180 v150 h-180 z"/>
                <path className="thin" d="M110 140 l40 -34 h180 l-40 34"/>
                <path className="thin" d="M290 140 l40 -34 v150 l-40 34"/>
                <line className="acc" x1="150" y1="190" x2="250" y2="190"/>
                <line className="acc" x1="150" y1="212" x2="220" y2="212"/>
                <rect className="fillmet" x="392" y="150" width="70" height="140" rx="3"/>
                <rect className="fillmet" x="478" y="150" width="70" height="140" rx="3"/>
                <path className="hotf" d="M462 196 h16 v48 h-16 z"/>
                <path className="dash tech-flow-anim" d="M406 172 h42 v32 h-42 v32 h42"/>
                <circle className="acc" cx="470" cy="120" r="16"/>
                <path className="hot" d="M470 104 v-12 M486 120 h12 M470 136 v12 M454 120 h-12"/>
                <text x="392" y="316" className="lbl">{isEn ? 'MOLD MAINTENANCE' : 'MANTENIMIENTO DEL MOLDE'}</text>
                <text x="110" y="316" className="lbl">{isEn ? 'SHIPPING' : 'DESPACHO'}</text>
              </g>

            </svg>
          </div>

          {/* Detail Panel */}
          <div className="bg-white/5 border border-white/10 text-white rounded-custom p-[34px] flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs text-gold tracking-widest block mb-3.5">
                {steps[cur].num}
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                {t(steps[cur].titleKey)}
              </h3>
              <p className="text-[#C3D3E6] text-[16px] leading-relaxed mb-6">
                {t(steps[cur].descKey)}
              </p>
            </div>

            <div className="mt-auto pt-6 border-t border-white/15">
              <small className="block font-mono text-[11px] tracking-widest uppercase text-[#7F97B5] mb-2">
                {t('dlbl')}
              </small>
              <span className="text-[15px] font-semibold text-white">
                {t(steps[cur].deliverKey)}
              </span>

              {/* Navigation buttons */}
              <div className="flex gap-2.5 mt-6">
                <button 
                  onClick={() => goStep(cur - 1, true)}
                  className="bg-transparent border border-white/28 text-white px-[18px] py-2.5 rounded-custom text-[13px] font-bold hover:border-cyan hover:text-cyan-soft transition-all duration-200 cursor-pointer"
                >
                  {t('prev')}
                </button>
                <button 
                  onClick={() => goStep(cur + 1, true)}
                  className="bg-gold border-0 text-navy-900 px-[18px] py-2.5 rounded-custom text-[13px] font-bold hover:bg-[#e0940f] transition-all duration-200 cursor-pointer"
                >
                  {t('next')}
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

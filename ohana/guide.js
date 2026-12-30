const versions = {
  en: {},
  es: {
    a: 'Consultas',
    b: 'Terapeutas',
    c: 'Ubicación',
    tag: 'Sacramento, CA · Propuesta de diseño independiente',
    title: '¿Qué tienes<br>en <span>mente?</span>',
    desc: 'Terapia individual y de pareja en Sacramento. Podemos conversar en español, inglés o japonés.',
    small: 'Llama para una consulta gratuita.',
    question: '¿Quién viene?',
    choose: 'Elige una opción para empezar. Puedes cambiar de opinión.',
    one: 'Solo yo',
    two: 'Mi pareja y yo',
    three: 'Un grupo',
    learn: 'Ver la guía en inglés',
    therapists: 'Conoce a tus terapeutas',
    ea: 'Elvira acompaña a mujeres que desean mejorar sus relaciones. Estudió psicología en UC Davis y ha trabajado en salud mental comunitaria en Sacramento.',
    ta: 'Takeshi trabaja con adultos y familias que afrontan el estrés o la ansiedad. Su experiencia con las culturas japonesa y estadounidense influye en su enfoque.',
    bios: 'Leer los dos perfiles en inglés',
    where: 'En la esquina de O Street y Alhambra Boulevard',
    suite: 'Oficina 13',
    map: 'Abrir en Google Maps',
    call: 'Antes de venir',
    plan: 'Llama para confirmar tu cita, el idioma que prefieres y las tarifas actuales. Hay estacionamiento gratuito en la esquina de O y Alhambra.',
    safe: 'Por tu privacidad, evita incluir datos de salud en mensajes por internet.',
    disclaimer:
      'Propuesta de diseño independiente. Confirma los servicios directamente con Ohana Counseling.',
    official: 'Sitio oficial',
  },
  ja: {
    a: 'ご相談',
    b: '担当者',
    c: 'アクセス',
    tag: 'サクラメント · 自主制作のデザイン案',
    title: '今、何が<br><span>気になりますか。</span>',
    desc: 'サクラメントで個人とカップルのためのカウンセリングを行っています。日本語、英語、スペイン語でご相談いただけます。',
    small: '無料相談のお申し込みはお電話で。',
    question: 'どなたとご一緒ですか。',
    choose: 'まずは気になる項目を選んでください。後から変更できます。',
    one: 'ひとりで',
    two: 'パートナーと',
    three: 'グループで',
    learn: '英語の案内を見る',
    therapists: 'カウンセラーの紹介',
    ea: 'エルビラは、大切な人との関係に悩む女性の相談に応じています。カリフォルニア大学デービス校で心理学を学び、サクラメントの地域精神保健に携わってきました。',
    ta: 'タケシは、ストレスや不安を抱える大人やご家族を支援しています。日本と米国の両方の文化に触れてきた経験を生かしています。',
    bios: '英語で二人の紹介を読む',
    where: 'Oストリートとアルハンブラ通りの角',
    suite: '13号室',
    map: 'Google マップで開く',
    call: 'お越しになる前に',
    plan: 'ご予約、希望の言語、現在の料金は電話でご確認ください。交差点の角に無料駐車場があります。',
    safe: 'オンラインのメッセージには健康に関する個人情報を記載しないでください。',
    disclaimer: 'これは自主制作のデザイン案です。サービスについては直接お問い合わせください。',
    official: '公式サイト',
  },
}
const sessions = {
  en: [
    [
      'Individual counseling',
      'A 50-minute conversation about what’s happening in your life. You decide what to share and what you want to work on.',
    ],
    [
      'Couples counseling',
      'Spend 90 minutes together with a therapist to talk about patterns in your relationship. Preparing for marriage? Ask about premarital counseling when you call.',
    ],
    [
      'Group counseling',
      'Meet with a counselor and others for 90 minutes. Groups have included support for parents and people going through divorce. Call to ask which are open.',
    ],
  ],
  es: [
    [
      'Terapia individual',
      'Una conversación de 50 minutos sobre lo que estás viviendo. Tú decides qué compartir y qué te gustaría trabajar.',
    ],
    [
      'Terapia de pareja',
      'Una sesión de 90 minutos para hablar de los patrones en su relación. Si planean casarse, pregunten también por la terapia prematrimonial.',
    ],
    [
      'Terapia de grupo',
      'Sesiones de 90 minutos con un terapeuta y otras personas. Ha habido grupos para madres, padres y personas en proceso de divorcio. Llama para saber cuáles están disponibles.',
    ],
  ],
  ja: [
    [
      '個人カウンセリング',
      '今の生活についてお話しする50分間です。話したいことや取り組みたいことはご自身で決められます。',
    ],
    [
      'カップルカウンセリング',
      'お二人の関係についてカウンセラーと話す90分間です。ご結婚を控えた方は、結婚前のカウンセリングについてもお問い合わせください。',
    ],
    [
      'グループカウンセリング',
      'カウンセラーや参加者と一緒に過ごす90分間です。子育て中の方や離婚を経験している方のグループなどがあります。現在の開催状況はお電話でご確認ください。',
    ],
  ],
}
const all = (s) => Array.from(document.querySelectorAll(s)),
  el = (s) => document.querySelector(s)
const words = all('[data-i]')
words.forEach((n) => (versions.en[n.dataset.i] = n.innerHTML))
let index = 0
function show() {
  const [title, body] = sessions[document.documentElement.lang][index]
  el('#session').textContent = title
  el('#explain').textContent = body
  el('#learn').href =
    'https://ohana-counseling.weebly.com/' + ['individual', 'couples', 'group'][index] + '-counseling.html'
  all('.tabs button').forEach((b, n) => b.setAttribute('aria-pressed', String(n === index)))
  const spaces = [
    [[13, 7, 1.8]],
    [
      [1, 7, 1.3],
      [66, 50, 1.05],
    ],
    [
      [0, 50, 0.95],
      [30, 3, 1.08],
      [80, 43, 0.92],
    ],
  ]
  el('#flock').innerHTML = spaces[index]
    .map(
      ([x, y, z]) =>
        '<image href="assets/fold.svg" x="' +
        x +
        '" y="' +
        y +
        '" width="' +
        z * 64 +
        '" height="' +
        z * 56 +
        '"/>',
    )
    .join('')
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches)
    el('.response svg').animate([{ transform: 'translateY(7px) rotate(-5deg)' }, { transform: 'none' }], {
      duration: 450,
      easing: 'ease-out',
    })
}
function setLanguage(lang) {
  document.documentElement.lang = lang
  words.forEach((node) => (node.innerHTML = versions[lang][node.dataset.i]))
  all('.languages button').forEach((btn) => btn.setAttribute('aria-pressed', String(btn.lang === lang)))
  show()
}
all('.tabs button').forEach(
  (node, n) =>
    (node.onclick = () => {
      index = n
      show()
    }),
)
all('.languages button').forEach(
  (btn) =>
    (btn.onclick = () => {
      setLanguage(btn.lang)
      const url = new URL(location.href)
      url.searchParams.set('lang', btn.lang)
      history.replaceState(history.state, '', url)
    }),
)
const initial = new URL(location.href).searchParams.get('lang')
setLanguage(Object.hasOwn(versions, initial) ? initial : 'en')

const versions = {
  en: {},
  es: {
    a: 'Consultas',
    b: 'Terapeutas',
    c: 'Ubicación',
    tag: 'Ohana Counseling · Propuesta independiente',
    skip: 'Ir a las opciones de terapia',
    ahead: '¿Qué puedo decir cuando llame?',
    starter: 'Al llamar',
    drive: '¿Vienes por la US-50 o la CA-99?',
    west: 'Desde la US-50 oeste, toma la salida 7 hacia Stockton Boulevard. Gira a la derecha en Stockton, a la derecha en Alhambra y a la derecha en O Street.',
    north:
      'Desde la CA-99 norte, sigue hacia la Capital City Freeway. Toma la salida de N Street. Gira a la izquierda en 30th, a la derecha en N, a la derecha en Alhambra y a la izquierda en O Street.',
    title: '¿Qué tienes<br>en <span>mente?</span>',
    desc: 'Terapia individual y de pareja en Sacramento. Podemos conversar en español, inglés o japonés.',
    small: 'Llama para una consulta gratuita.',
    question: '¿Quién viene?',
    choose: 'Elige una opción para ver la duración y un ejemplo de cómo pedir una cita.',
    one: 'Solo yo',
    two: 'Mi pareja y yo',
    three: 'Un grupo',
    learn: 'Ver la guía en inglés',
    therapists: 'Elvira y Takeshi Abe',
    ea: 'Elvira fue voluntaria en una clínica de salud mental durante la secundaria y estudió psicología en UC Davis. En su consulta privada atiende a mujeres que buscan apoyo en sus relaciones.',
    ta: 'Takeshi trabaja con adultos y familias que afrontan el estrés, la depresión o la ansiedad. Habla japonés y su experiencia en las culturas japonesa y estadounidense influye en su trabajo.',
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
    tag: 'Ohana Counseling · 自主制作のデザイン案',
    skip: 'カウンセリングの種類へ',
    ahead: '電話ではどう話せばいいですか？',
    starter: 'お電話の例',
    drive: '国道50号線または州道99号線からの道順',
    west: '国道50号線を西に進み、7番出口でストックトン通りへ。ストックトン通り、アルハンブラ通り、Oストリートの順に右折してください。',
    north:
      '州道99号線を北上し、キャピタルシティ・フリーウェイのNストリート出口で降ります。30番通りを左折、Nストリートとアルハンブラ通りをそれぞれ右折し、Oストリートを左折してください。',
    title: '今、何が<br><span>気になりますか。</span>',
    desc: 'サクラメントで個人とカップルのためのカウンセリングを行っています。日本語、英語、スペイン語でご相談いただけます。',
    small: '無料相談のお申し込みはお電話で。',
    question: 'どなたとご一緒ですか。',
    choose: '種類を選ぶと、所要時間と電話での相談例をご覧いただけます。',
    one: 'ひとりで',
    two: 'パートナーと',
    three: 'グループで',
    learn: '英語の案内を見る',
    therapists: 'エルビラとタケシのご紹介',
    ea: 'エルビラは高校時代にメンタルヘルスのクリニックでボランティアを経験し、カリフォルニア大学デービス校で心理学を学びました。現在は人間関係に悩む女性の相談に応じています。',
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
const examples = {
  en: [
    '“Hi, I’d like to ask about individual counseling in English. Are you taking new clients?”',
    '“My partner and I would like to talk with a counselor in English. When could we have a first call?”',
    '“I’m looking for a support group in English. Which groups are accepting new members?”',
  ],
  es: [
    '“Hola, me interesa la terapia individual en español. ¿Están aceptando nuevos pacientes?”',
    '“A mi pareja y a mí nos gustaría hablar con un terapeuta en español. ¿Cuándo podríamos tener una primera consulta?”',
    '“Busco un grupo de apoyo en español. ¿Qué grupos aceptan nuevos miembros?”',
  ],
  ja: [
    '「日本語で個人カウンセリングを受けたいのですが、初めての相談を受け付けていますか？」',
    '「二人で日本語のカウンセリングを受けたいのですが、初回の相談はいつできますか？」',
    '「日本語のサポートグループを探しています。今から参加できるグループはありますか？」',
  ],
}
let index = 0
function show() {
  const language = document.documentElement.lang
  el('#example').textContent = examples[language][index]
  el('.tabs').setAttribute('aria-label', versions[language].question)
  const [title, body] = sessions[document.documentElement.lang][index]
  el('#session').textContent = title
  el('#explain').textContent = body
  el('#learn').href =
    'https://ohana-counseling.weebly.com/' +
    ['individual', 'couples', 'group'][index] +
    '-counseling.html'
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
    el('.response svg').animate(
      [{ transform: 'translateY(7px) rotate(-5deg)' }, { transform: 'none' }],
      {
        duration: 450,
        easing: 'ease-out',
      },
    )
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
